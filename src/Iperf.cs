using System.Diagnostics;
using System.Text.Json;
using System.Text.RegularExpressions;

/// Direction: "up" (this computer sends), "down" (server sends) or "both" at once.
public record RunRequest(string Mode, string? Host, int Port = 5201, bool Udp = false, string Direction = "up",
    int Duration = 10, int Parallel = 1, int BandwidthMbps = 0, int OmitSeconds = 0, int WindowKb = 0,
    int Ports = 1, string Dscp = "", bool Keep = true); // Ports: server only. Keep: save the result to the history.

/// Mbps is the test's main direction; DownMbps is only set for "both".
public record Point(double T, double Mbps, double? JitterMs, double? LossPct, long? Retransmits, double? DownMbps = null, double? UpMbps = null);

public class Result
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N");
    public DateTime Time { get; set; } = DateTime.Now;
    public string Peer { get; set; } = "";
    public string Protocol { get; set; } = "TCP";
    public bool Reverse { get; set; }
    public bool Bidir { get; set; }
    public int Parallel { get; set; } = 1;
    public List<Point> Points { get; set; } = [];
    public double? SentMbps { get; set; }
    public double? ReceivedMbps { get; set; }
    public double? DownMbps { get; set; }
    public double? JitterMs { get; set; }
    public double? LossPct { get; set; }
    public long? Retransmits { get; set; }
    public double? IdleMs { get; set; }
    public double? LoadedMs { get; set; }
    public double? LinkMbps { get; set; }
    public string? LinkName { get; set; }
    public double? UpMbps { get; set; } // browser tests: ReceivedMbps is the download
    public string? Device { get; set; }
    public bool Incoming { get; set; } // someone else's test against this computer's server

    /// A frozen copy for the history, so later output cannot change a saved test.
    public Result Copy()
    {
        var copy = (Result)MemberwiseClone();
        copy.Points = [.. Points];
        return copy;
    }
}

public static partial class Iperf
{
    [GeneratedRegex(@"^[A-Za-z0-9_:][A-Za-z0-9._:%-]{0,252}\z")]
    private static partial Regex HostPattern();

    static readonly string[] Marks = ["", "ef", "af41", "af31", "af21", "af11", "cs1"];

    /// Returns null when the request is valid, otherwise the reason.
    public static string? Validate(RunRequest r) =>
        r.Mode is not ("client" or "server") ? "mode" :
        r.Port is < 1 or > 65535 ? "port" :
        r.Mode == "server" ? (r.Ports is < 1 or > 8 || r.Port + r.Ports - 1 > 65535 ? "ports" : null) :
        !HostPattern().IsMatch(r.Host ?? "") ? "host" :
        r.Direction is not ("up" or "down" or "both") ? "direction" :
        r.Duration is < 1 or > 3600 ? "duration" :
        r.Parallel is < 1 or > 128 ? "parallel" :
        r.BandwidthMbps is < 0 or > 400_000 ? "bandwidth" :
        r.OmitSeconds is < 0 or > 60 ? "omit" :
        r.WindowKb is < 0 or > 65_536 ? "window" :
        !Marks.Contains(r.Dscp) ? "dscp" : null;

    public static List<string> Args(RunRequest r)
    {
        List<string> a = r.Mode == "server" ? ["-s"] : ["-c", r.Host!, "-t", $"{r.Duration}", "-P", $"{r.Parallel}"];
        a.AddRange(["-p", $"{r.Port}", "--json-stream", "--forceflush"]);
        if (r.Mode == "server") return a;
        a.AddRange(["--connect-timeout", "5000"]);
        if (r.Udp) a.Add("-u");
        if (r.Direction == "down") a.Add("-R");
        if (r.Direction == "both") a.Add("--bidir");
        // iperf3 silently limits UDP to 1 Mbit/s, so a UDP test always gets an explicit rate.
        var rate = r.BandwidthMbps > 0 ? r.BandwidthMbps : r.Udp ? 100 : 0;
        if (rate > 0) a.AddRange(["-b", $"{rate}M"]);
        if (r.OmitSeconds > 0) a.AddRange(["-O", $"{r.OmitSeconds}"]);
        if (r.WindowKb > 0) a.AddRange(["-w", $"{r.WindowKb}K"]);
        if (r.Dscp != "") a.AddRange(["--dscp", r.Dscp]);
        return a;
    }

    public static string? Find()
    {
        var name = OperatingSystem.IsWindows() ? "iperf3.exe" : "iperf3";
        var dirs = new[] { AppContext.BaseDirectory, Path.Combine(AppContext.BaseDirectory, "iperf3") }
            // a relative PATH entry would run whatever lies in the current folder
            .Concat((Environment.GetEnvironmentVariable("PATH") ?? "").Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries).Select(d => d.Trim('"')).Where(Path.IsPathFullyQualified));
        return dirs.Select(d => Path.Combine(d, name)).FirstOrDefault(File.Exists);
    }

    static ProcessStartInfo Command(string exe, IEnumerable<string> args)
    {
        var psi = new ProcessStartInfo(exe)
        {
            RedirectStandardOutput = true, RedirectStandardError = true, UseShellExecute = false, CreateNoWindow = true,
        };
        foreach (var arg in args) psi.ArgumentList.Add(arg);
        return psi;
    }

    /// "3.22.1", or null when iperf3 is missing or will not run.
    public static string? Version()
    {
        if (Find() is not { } exe) return null;
        try
        {
            using var p = Process.Start(Command(exe, ["--version"]))!;
            // A broken iperf3 on PATH must not freeze the app.
            var line = p.StandardOutput.ReadLineAsync();
            var words = line.Wait(3000) ? (line.Result ?? "").Split(' ') : [];
            if (!p.WaitForExit(1000)) p.Kill(entireProcessTree: true);
            return words.Length > 1 ? words[1] : null;
        }
        catch (Exception e) when (e is System.ComponentModel.Win32Exception or InvalidOperationException) { return null; }
    }

    public static Process Start(string exe, RunRequest r) => Process.Start(Command(exe, Args(r)))!;

    static double? Num(JsonElement e, string name) =>
        e.ValueKind == JsonValueKind.Object && e.TryGetProperty(name, out var v) && v.ValueKind == JsonValueKind.Number ? v.GetDouble() : null;

    static JsonElement Obj(JsonElement e, string name) =>
        e.ValueKind == JsonValueKind.Object && e.TryGetProperty(name, out var v) ? v : default;

    public static bool IsStart(string line)
    {
        try
        {
            using var doc = JsonDocument.Parse(line);
            var ev = Obj(doc.RootElement, "event");
            return ev.ValueKind == JsonValueKind.String && ev.GetString() == "start";
        }
        catch (JsonException) { return false; }
    }

    /// Applies one --json-stream line. Returns "start", "interval", "end", "error" or null for anything else.
    public static string? Apply(string line, Result result, out string? error)
    {
        error = null;
        JsonDocument doc;
        try { doc = JsonDocument.Parse(line); }
        catch (JsonException) { return null; }
        using (doc)
        {
            var ev = Obj(doc.RootElement, "event");
            if (ev.ValueKind != JsonValueKind.String) return null;
            var data = Obj(doc.RootElement, "data");
            switch (ev.GetString())
            {
                case "start":
                    var test = Obj(data, "test_start");
                    if (Obj(test, "protocol").ValueKind == JsonValueKind.String) result.Protocol = Obj(test, "protocol").GetString()!;
                    result.Reverse = Num(test, "reverse") == 1;
                    result.Bidir = Num(test, "bidir") == 1;
                    result.Parallel = (int)(Num(test, "num_streams") ?? 1);
                    var host = Obj(Obj(data, "accepted_connection"), "host");
                    if (host.ValueKind == JsonValueKind.String) result.Peer = host.GetString()!;
                    return "start";
                case "interval":
                    var sum = Obj(data, "sum");
                    if (Num(sum, "bits_per_second") is not { } bps) return null;
                    // Warm-up intervals (-O) are not part of the result.
                    if (Obj(sum, "omitted").ValueKind == JsonValueKind.True) return null;
                    if (result.Points.Count >= 3600) return null; // a remote client chooses how long a server test runs
                    result.Points.Add(new Point(Num(sum, "end") ?? result.Points.Count + 1, bps / 1e6,
                        Num(sum, "jitter_ms"), Num(sum, "lost_percent"), (long?)Num(sum, "retransmits"),
                        Num(Obj(data, "sum_bidir_reverse"), "bits_per_second") / 1e6));
                    return "interval";
                case "end":
                    var sent = Obj(data, "sum_sent");
                    var received = Obj(data, "sum_received");
                    var total = Obj(data, "sum");
                    result.SentMbps = Num(sent, "bits_per_second") / 1e6;
                    result.ReceivedMbps = (Num(received, "bits_per_second") ?? Num(total, "bits_per_second")) / 1e6;
                    // A TCP server reports 0 for the direction it did not measure.
                    if (result.Protocol == "TCP" && result.SentMbps == 0 && result.ReceivedMbps > 0) result.SentMbps = null;
                    if (result.Protocol == "TCP" && result.ReceivedMbps == 0 && result.SentMbps > 0) result.ReceivedMbps = null;
                    // TCP reports received and sent separately, UDP only a sum; a server may fill just the sent side.
                    result.DownMbps = new[] { "sum_received_bidir_reverse", "sum_bidir_reverse", "sum_sent_bidir_reverse" }
                        .Select(name => Num(Obj(data, name), "bits_per_second")).FirstOrDefault(v => v > 0) / 1e6;
                    result.JitterMs = Num(total, "jitter_ms") ?? Num(received, "jitter_ms") ?? result.JitterMs;
                    result.LossPct = Num(total, "lost_percent") ?? Num(received, "lost_percent");
                    result.Retransmits = (long?)Num(sent, "retransmits");
                    return "end";
                case "error":
                    error = data.ValueKind == JsonValueKind.String ? data.GetString() : data.ToString();
                    return "error";
                default:
                    return null;
            }
        }
    }
}

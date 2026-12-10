using System.Diagnostics;
using System.Net.NetworkInformation;

/// Owns the iperf3 processes (one client, or one server per port) and the live result the UI polls.
public class Runner(Store store)
{
    readonly Lock gate = new();
    readonly List<Process> processes = [];
    Result live = new();
    string? mode, error;
    int stops; // lets Stop cancel a start that is still measuring

    public object State()
    {
        lock (gate)
            return new
            {
                running = processes.Count > 0, mode, error,
                live = new { live.Peer, live.Protocol, live.Reverse, live.Bidir, live.Parallel, Points = live.Points.ToArray(), live.SentMbps, live.ReceivedMbps, live.DownMbps, live.JitterMs, live.LossPct, live.Retransmits, live.IdleMs, live.LoadedMs, live.LinkMbps, live.LinkName },
            };
    }

    public string? Start(RunRequest request)
    {
        if (Iperf.Validate(request) is { } invalid) return invalid;
        if (Iperf.Find() is not { } exe) return "iperf3-missing";
        int before;
        lock (gate)
        {
            if (processes.Count > 0) return "busy";
            before = stops;
        }
        var client = request.Mode == "client";
        // measured before the lock, so polling stays responsive
        var idle = client ? Net.Idle(request.Host!) : null;
        var link = client ? Net.LinkFor(request.Host!) : null;
        lock (gate)
        {
            if (processes.Count > 0) return "busy";
            if (stops != before) return null; // stopped while measuring
            mode = request.Mode;
            error = null;
            live = new Result { Incoming = !client, Peer = client ? request.Host! : "", IdleMs = idle, LinkName = link?.Name, LinkMbps = link?.Mbps };
            for (var i = 0; i < (client ? 1 : request.Ports); i++)
            {
                var one = request with { Port = request.Port + i };
                Process p;
                try { p = Iperf.Start(exe, one); }
                catch (System.ComponentModel.Win32Exception e) { StopAll(); return e.Message; }
                processes.Add(p);
                _ = Pump(p, one, live);
                if (idle is not null) _ = Task.Run(() => SamplePing(p, request.Host!, live));
            }
            return null;
        }
    }

    /// Delay while the line is full: ping for as long as the test runs.
    async Task SamplePing(Process p, string host, Result result)
    {
        using var ping = new Ping();
        List<double> samples = [];
        while (true)
        {
            var ms = Net.Rtt(ping, host, 3000); // a bloated line answers very late
            lock (gate)
            {
                if (!processes.Contains(p) || result.SentMbps is not null || result.ReceivedMbps is not null) return;
                if (ms is { } value && result.Points.Count > 0)
                {
                    samples.Add(value);
                    result.LoadedMs = Net.Median(samples);
                    if (result.Protocol != "UDP") result.JitterMs = Diag.Summarize(samples.Select(s => (double?)s).ToList()).Jitter;
                }
            }
            await Task.Delay(250);
        }
    }

    async Task Pump(Process p, RunRequest request, Result current)
    {
        string? failure = null;
        try
        {
            var stderr = Tail(p.StandardError);
            while (await p.StandardOutput.ReadLineAsync() is { } line)
            {
                lock (gate)
                {
                    if (!processes.Contains(p)) return;
                    // A server handles many tests in a row: each "start" begins a fresh result, and the newest is shown.
                    if (request.Mode == "server" && Iperf.IsStart(line)) { live = current = new Result { Incoming = true }; error = null; }
                    var kind = Iperf.Apply(line, current, out var message);
                    if (kind == "error") error = message;
                    if (kind == "end" && request.Keep && current.Points.Count > 0) store.AddResult(current.Copy());
                }
            }
            await p.WaitForExitAsync();
            var tail = (await stderr).Trim();
            if (p.ExitCode != 0) failure = tail.Length > 0 ? tail : $"iperf3 exit code {p.ExitCode}";
        }
        catch (Exception e) // nobody awaits this task, so every failure must reach the screen
        {
            failure = e.Message; // e.g. the history file cannot be written
        }
        finally
        {
            // Whatever happened, never stay "busy" with a dead or forgotten process.
            lock (gate)
            {
                if (processes.Remove(p))
                {
                    Kill(p);
                    error ??= failure;
                    if (failure is not null) StopAll(); // one dead port must not hide behind the others
                }
            }
            p.Dispose();
        }
    }

    /// A server runs for days: keep only the end of what it complains about.
    static async Task<string> Tail(StreamReader reader)
    {
        var tail = "";
        var buffer = new char[1024];
        int read;
        while ((read = await reader.ReadAsync(buffer)) > 0)
        {
            tail += new string(buffer, 0, read);
            if (tail.Length > 4000) tail = tail[^4000..];
        }
        return tail;
    }

    static void Kill(Process p)
    {
        try
        {
            if (p.HasExited) return;
            p.Kill(entireProcessTree: true);
            p.WaitForExit(3000); // so the port is free for the next start
        }
        catch (Exception e) when (e is InvalidOperationException or System.ComponentModel.Win32Exception) { }
    }

    void StopAll()
    {
        foreach (var p in processes) Kill(p);
        processes.Clear();
    }

    public void Stop()
    {
        lock (gate)
        {
            stops++;
            StopAll();
        }
    }
}

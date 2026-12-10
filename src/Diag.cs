using System.Diagnostics;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;

public record DiagRequest(string? Host, int Port = 5201);
public record PingStats(int Sent, int Lost, double? Min, double? Avg, double? Max, double? Jitter);
public record PortState(int Port, bool Open, double? Ms);
public record Hop(int Number, string? Address, double? Ms);
public record Adapter(string Name, string[] Addresses, string[] Gateways, string[] Dns, double? Mbps, string Mac);

/// Quick checks of one host that need no iperf3 server on the other side.
public static class Diag
{
    /// The services people ask about first; the port in the form is added to them.
    static readonly int[] Common = [22, 53, 80, 443, 445, 3389];

    /// Null entries are lost pings. Jitter is the mean change between answers that follow each other.
    public static PingStats Summarize(IReadOnlyList<double?> samples)
    {
        var got = samples.OfType<double>().ToArray();
        if (got.Length == 0) return new(samples.Count, samples.Count, null, null, null, null);
        return new(samples.Count, samples.Count - got.Length, got.Min(), got.Average(), got.Max(),
            got.Length > 1 ? got.Zip(got.Skip(1), (a, b) => Math.Abs(b - a)).Average() : null);
    }

    public static async Task<PingStats> Ping(string host, CancellationToken cancel)
    {
        using var ping = new Ping();
        List<double?> samples = [];
        for (var i = 0; i < 20; i++)
        {
            cancel.ThrowIfCancellationRequested();
            samples.Add(Net.Rtt(ping, host, 1000));
            await Task.Delay(200, cancel);
        }
        return Summarize(samples);
    }

    public static Task<PortState[]> Ports(string host, int extra, CancellationToken cancel) =>
        Task.WhenAll(Common.Append(extra).Distinct().Order().Select(async port =>
        {
            using var client = new TcpClient();
            using var limit = CancellationTokenSource.CreateLinkedTokenSource(cancel);
            limit.CancelAfter(1500);
            var watch = Stopwatch.StartNew();
            try
            {
                await client.ConnectAsync(host, port, limit.Token);
                return new PortState(port, true, watch.Elapsed.TotalMilliseconds);
            }
            catch (Exception e) when (e is SocketException || e is OperationCanceledException && !cancel.IsCancellationRequested)
            {
                return new PortState(port, false, null);
            }
        }));

    public static async Task<object> Lookup(string host, CancellationToken cancel)
    {
        var watch = Stopwatch.StartNew();
        string[] addresses = [];
        string? name = null;
        try
        {
            addresses = (await Dns.GetHostAddressesAsync(host, cancel)).Select(a => a.ToString()).ToArray();
            var ms = watch.Elapsed.TotalMilliseconds;
            // for an address, the interesting answer is its name
            if (IPAddress.TryParse(host, out var ip)) name = (await Dns.GetHostEntryAsync(ip.ToString(), cancel)).HostName;
            return new { addresses, name, ms };
        }
        catch (SocketException) { return new { addresses, name, ms = watch.Elapsed.TotalMilliseconds }; }
    }

    /// Pings with a growing hop limit. Empty when this system does not allow it.
    public static async Task<List<Hop>> Trace(string host, CancellationToken cancel)
    {
        List<Hop> hops = [];
        try
        {
            var address = (await Dns.GetHostAddressesAsync(host, cancel)).OrderBy(a => a.AddressFamily != AddressFamily.InterNetwork).FirstOrDefault();
            if (address is null) return hops;
            using var ping = new Ping();
            var payload = new byte[32];
            var silent = 0;
            for (var ttl = 1; ttl <= 30 && silent < 5; ttl++)
            {
                cancel.ThrowIfCancellationRequested();
                var watch = Stopwatch.StartNew();
                var reply = ping.Send(address, 1000, payload, new PingOptions(ttl, true));
                var answered = reply.Status is IPStatus.Success or IPStatus.TtlExpired or IPStatus.TimeExceeded;
                silent = answered ? 0 : silent + 1;
                hops.Add(new Hop(ttl, answered ? reply.Address.ToString() : null, answered ? watch.Elapsed.TotalMilliseconds : null));
                if (reply.Status == IPStatus.Success) break;
            }
        }
        catch (Exception e) when (e is PingException or SocketException or PlatformNotSupportedException) { }
        return hops;
    }

    /// The network cards in use on this computer.
    public static List<Adapter> Adapters() => NetworkInterface.GetAllNetworkInterfaces()
        .Where(n => n.OperationalStatus == OperationalStatus.Up && n.NetworkInterfaceType != NetworkInterfaceType.Loopback)
        .Select(n =>
        {
            var ip = n.GetIPProperties();
            return new Adapter(n.Name,
                ip.UnicastAddresses.Where(a => a.Address.AddressFamily == AddressFamily.InterNetwork).Select(a => $"{a.Address}/{a.PrefixLength}").ToArray(),
                ip.GatewayAddresses.Select(g => g.Address.ToString()).ToArray(),
                ip.DnsAddresses.Where(a => a.AddressFamily == AddressFamily.InterNetwork).Select(a => a.ToString()).ToArray(),
                n.Speed > 0 ? n.Speed / 1e6 : null,
                string.Join(':', n.GetPhysicalAddress().GetAddressBytes().Select(b => b.ToString("X2"))));
        })
        .Where(a => a.Addresses.Length > 0)
        .OrderByDescending(a => a.Gateways.Length > 0)
        .ToList();
}

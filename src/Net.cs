using System.Diagnostics;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;

/// The measurements iperf3 does not make: ping delay, the network card in use and the path MTU.
public static class Net
{
    public static double? Median(IReadOnlyCollection<double> values)
    {
        if (values.Count == 0) return null;
        var sorted = values.Order().ToArray();
        var middle = sorted.Length / 2;
        return sorted.Length % 2 == 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    }

    /// Round trip in milliseconds, or null without an answer. Timed here because PingReply only has whole milliseconds.
    public static double? Rtt(Ping ping, string host, int timeout = 500)
    {
        try
        {
            var watch = Stopwatch.StartNew();
            return ping.Send(host, timeout).Status == IPStatus.Success ? watch.Elapsed.TotalMilliseconds : null;
        }
        catch (Exception e) when (e is PingException or SocketException or InvalidOperationException or PlatformNotSupportedException) { return null; }
    }

    /// Delay before the test loads the line.
    public static double? Idle(string host)
    {
        using var ping = new Ping();
        List<double> samples = [];
        for (var i = 0; i < 4; i++)
        {
            if (Rtt(ping, host) is not { } ms) break; // no answer: do not hold the start up
            samples.Add(ms);
        }
        return Median(samples);
    }

    /// The network card traffic to this host leaves through, with its negotiated speed.
    public static (string Name, double Mbps)? LinkFor(string host)
    {
        try
        {
            var target = Dns.GetHostAddresses(host).OrderBy(a => a.AddressFamily != AddressFamily.InterNetwork).First();
            using var socket = new UdpClient(target.AddressFamily);
            socket.Connect(target, 9); // chooses a route, sends nothing
            var local = ((IPEndPoint)socket.Client.LocalEndPoint!).Address;
            if (local.IsIPv4MappedToIPv6) local = local.MapToIPv4();
            var card = NetworkInterface.GetAllNetworkInterfaces()
                .Where(n => n.NetworkInterfaceType != NetworkInterfaceType.Loopback)
                .FirstOrDefault(n => n.GetIPProperties().UnicastAddresses.Any(a => a.Address.Equals(local)));
            return card is { Speed: > 0 } ? (card.Name, card.Speed / 1e6) : null;
        }
        catch (Exception e) when (e is SocketException or NetworkInformationException or PlatformNotSupportedException or InvalidOperationException or ArgumentException) { return null; }
    }

    /// The largest value in [low, high] that fits, or null when even low does not.
    public static int? Largest(int low, int high, Func<int, bool> fits)
    {
        if (!fits(low)) return null;
        while (low < high)
        {
            var middle = (low + high + 1) / 2;
            if (fits(middle)) low = middle;
            else high = middle - 1;
        }
        return low;
    }

    /// Largest packet that reaches the host unfragmented, up to 9000. Null when ping cannot tell.
    public static int? PathMtu(string host, CancellationToken cancel = default)
    {
        try
        {
            var address = Dns.GetHostAddresses(host).OrderBy(a => a.AddressFamily != AddressFamily.InterNetwork).First();
            var headers = address.AddressFamily == AddressFamily.InterNetwork ? 28 : 48; // IP + ICMP
            using var ping = new Ping();
            var options = new PingOptions(64, dontFragment: true);
            bool Fits(int payload)
            {
                cancel.ThrowIfCancellationRequested();
                var buffer = new byte[payload];
                for (var attempt = 0; attempt < 2; attempt++) // one lost ping must not shrink the answer
                {
                    var status = ping.Send(address, 700, buffer, options).Status;
                    if (status == IPStatus.Success) return true;
                    if (status == IPStatus.PacketTooBig) return false;
                }
                return false;
            }
            return Largest(548, 9000 - headers, Fits) + headers;
        }
        // Linux without raw socket rights cannot set the packet size.
        catch (Exception e) when (e is PingException or SocketException or PlatformNotSupportedException or InvalidOperationException) { return null; }
    }
}

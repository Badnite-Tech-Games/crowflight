/// `crowflight --self-test`: no test framework, exit code 0 means pass.
public static class SelfTest
{
    static int failed;

    static void Check(bool ok, string what)
    {
        if (ok) return;
        failed++;
        Console.WriteLine("FAIL " + what);
    }

    public static int Run()
    {
        var r = new Result();
        Check(Iperf.Apply("""{"event":"start","data":{"test_start":{"protocol":"UDP","reverse":1,"num_streams":4}}}""", r, out _) == "start"
              && r is { Protocol: "UDP", Reverse: true, Parallel: 4 }, "start");
        Check(Iperf.Apply("""{"event":"interval","data":{"sum":{"end":1.0,"bits_per_second":94000000,"retransmits":2}}}""", r, out _) == "interval"
              && r.Points is [{ Mbps: 94, Retransmits: 2 }], "interval");
        Check(Iperf.Apply("""{"event":"end","data":{"sum_sent":{"bits_per_second":95000000},"sum_received":{"bits_per_second":93000000},"sum":{"jitter_ms":0.5,"lost_percent":1.5}}}""", r, out _) == "end"
              && r is { SentMbps: 95, ReceivedMbps: 93, JitterMs: 0.5, LossPct: 1.5 }, "end");
        Check(Iperf.Apply("""{"event":"error","data":"unable to connect"}""", r, out var error) == "error" && error == "unable to connect", "error");
        Check(Iperf.Apply("not json", r, out _) is null && Iperf.Apply("[1]", r, out _) is null, "garbage");

        var server = new Result();
        Iperf.Apply("""{"event":"end","data":{"sum_sent":{"bits_per_second":8000000},"sum_received":{"bits_per_second":0}}}""", server, out _);
        Check(server is { SentMbps: 8, ReceivedMbps: null }, "unmeasured direction");

        var udpBoth = new Result { Protocol = "UDP" };
        Iperf.Apply("""{"event":"end","data":{"sum":{"bits_per_second":5000000},"sum_bidir_reverse":{"bits_per_second":4000000}}}""", udpBoth, out _);
        Check(udpBoth.DownMbps == 4, "udp bidir total");
        Check(Iperf.IsStart("""{"event": "start","data":{}}""") && !Iperf.IsStart("x"), "start detection");
        var frozen = r.Copy();
        r.Points.Add(new Point(9, 9, null, null, null));
        Check(frozen.Points.Count == r.Points.Count - 1, "copy is independent");
        r.Points.RemoveAt(r.Points.Count - 1);

        var ok = new RunRequest("client", "10.0.0.1", Udp: true, BandwidthMbps: 50);
        Check(Iperf.Validate(ok) is null, "valid request");
        Check(string.Join(' ', Iperf.Args(ok)) == "-c 10.0.0.1 -t 10 -P 1 -p 5201 --json-stream --forceflush --connect-timeout 5000 -u -b 50M", "args");
        Check(string.Join(' ', Iperf.Args(ok with { BandwidthMbps = 0 })).EndsWith("-u -b 100M"), "udp gets a real rate");
        Check(string.Join(' ', Iperf.Args(ok with { Udp = false, BandwidthMbps = 0, Direction = "both", OmitSeconds = 2, WindowKb = 512 }))
              .EndsWith("--bidir -O 2 -w 512K"), "advanced args");
        Check(Iperf.Validate(ok with { Direction = "sideways" }) == "direction", "direction");
        var both = new Result();
        Iperf.Apply("""{"event":"interval","data":{"sum":{"end":1,"bits_per_second":9000000},"sum_bidir_reverse":{"bits_per_second":7000000}}}""", both, out _);
        Iperf.Apply("""{"event":"interval","data":{"sum":{"end":2,"bits_per_second":1,"omitted":true}}}""", both, out _);
        Check(both.Points is [{ Mbps: 9, DownMbps: 7 }], "bidir interval, warm-up skipped");
        Check(Iperf.Validate(ok with { Host = "-F" }) == "host", "option injection");
        Check(Iperf.Validate(ok with { Host = "a b" }) == "host", "space in host");
        Check(Iperf.Validate(ok with { Port = 0 }) == "port", "port");

        Check(string.Join(' ', Iperf.Args(ok with { Dscp = "ef" })).EndsWith("--dscp ef"), "dscp args");
        Check(Iperf.Validate(ok with { Dscp = "-F" }) == "dscp", "dscp list only");
        Check(Iperf.Validate(new RunRequest("server", null, 65535, Ports: 2)) == "ports", "port range");
        Check(Iperf.Validate(new RunRequest("server", null, Duration: 0)) is null && Iperf.Validate(ok with { Port = 65535, Ports = 8 }) is null, "mode ignores the other mode's fields");
        Check(Iperf.Validate(ok with { Host = "::1" }) is null && Iperf.Validate(ok with { Host = "a\n" }) == "host", "ipv6 loopback, trailing newline");
        Check(Net.Median([5, 1, 3]) == 3 && Net.Median([4, 2]) == 3 && Net.Median([]) is null, "median");
        Check(Net.Largest(548, 8972, n => n <= 1472) == 1472 && Net.Largest(548, 8972, _ => true) == 8972 && Net.Largest(548, 8972, _ => false) is null, "mtu search");

        var file = Path.Combine(Path.GetTempPath(), $"crowflight-{Guid.NewGuid():N}.json");
        new Store(file).AddResult(r);
        Check(new Store(file).Snapshot().History is [{ ReceivedMbps: 93 }], "store round trip");
        new Store(file).SaveTarget(new Target("lab", "10.0.0.2", 5201, new() { ["parallel"] = "4" }));
        new Store(file).SaveSettings(new Settings(Expected: 1000));
        new Store(file).ClearHistory();
        Check(new Store(file).Snapshot() is { History.Count: 0, Settings.Expected: 1000, Targets: [{ Test: not null }] }, "profile, settings, clear");
        File.WriteAllText(file, "{broken");
        Check(new Store(file).Snapshot().History.Count == 0 && File.Exists(file + ".bad"), "corrupt file kept");
        File.Delete(file + ".bad");

        Check(Diag.Summarize([10, null, 14, 12]) is { Sent: 4, Lost: 1, Min: 10, Avg: 12, Max: 14, Jitter: 3 }
              && Diag.Summarize([null]) is { Lost: 1, Avg: null }, "ping summary");

        var report = new WebReport("Lab\n", [90, 95], [40, 45], 92, 42, 3, 0.4, 20);
        var phone = WebTest.ToResult(report, "10.0.0.9", "Mozilla/5.0 (Linux; Android 15)");
        Check(phone is { Peer: "Lab", Device: "Android (10.0.0.9)", ReceivedMbps: 92, UpMbps: 42, Points.Count: 2 }, "browser result");
        Check(WebTest.ToResult(report with { DownMbps = -1 }, "a", "") is null && WebTest.ToResult(report with { Up = new double[31] }, "a", "") is null
              && WebTest.ToResult(report with { Down = null }, "a", "") is null, "bad browser result");
        var watch = new WebTest(new Store(file));
        Check(watch.Progress(new("Lab", "down", 50), "10.0.0.9", "Android") && watch.Progress(new("Lab", "down", 60), "10.0.0.9", "Android")
              && watch.Progress(new("Lab", "up", 20), "10.0.0.9", "Android") && watch.Live() is [{ Peer: "Lab", Phase: "up", Down: [50, 60], Up: [20] }], "live progress");
        Check(!watch.Progress(new(null, "boom", 1), "a", "") && !watch.Progress(new(null, "down", -1), "a", ""), "bad live progress");
        var capped = new Store(file);
        capped.ClearHistory();
        capped.AddResult(new Result { Peer = "oldest" });
        for (var i = 0; i < 499; i++) capped.AddResult(new Result { Peer = "mine" });
        for (var i = 0; i < 305; i++) capped.AddResult(new Result { Protocol = "Web" });
        Check(capped.Snapshot().History is { Count: 800 } kept && kept[^1].Peer == "oldest", "browser results never push out local ones");
        Check(WebTest.Qr("http://10.0.0.1:5280/abcdef") is { Length: > 20 } qr && qr.All(row => row.Length == qr.Length), "qr");
        File.Delete(file);
        Check(new Brand("ITC", "Internal", "IT", "#ffcc00", "data:image/png;base64,iVBORw0KGgo=").Valid() && new Brand().Valid(), "brand");
        Check(!new Brand(Color: "red;}").Valid() && !new Brand(Logo: "data:image/svg+xml;base64,PHN2Zz4=").Valid()
              && !new Brand(Logo: "data:image/png;base64,aGVsbG8=").Valid() && !new Brand(Name: new string('a', 61)).Valid(), "bad brand");

        using (var key = System.Security.Cryptography.ECDsa.Create(System.Security.Cryptography.ECCurve.NamedCurves.nistP256))
        {
            var sig = key.SignData(Updater.Signed("a-2.0.0.exe", [1, 2, 3]), System.Security.Cryptography.HashAlgorithmName.SHA256);
            var pub = key.ExportSubjectPublicKeyInfoPem();
            Check(Updater.Verify(pub, "a-2.0.0.exe", [1, 2, 3], sig), "a signed update is accepted");
            Check(!Updater.Verify(pub, "a-2.0.0.exe", [1, 2, 4], sig) && !Updater.Verify(pub, "a-3.0.0.exe", [1, 2, 3], sig), "a changed or renamed update is refused");
            var tcp = new[] { "  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid", "   0: 0100007F:C350 0100007F:1F90 01 00000000:00000000 00:00000000 00000000  1001 0 5 1" };
            Check(Peer.Owner(tcp, 50000, 8080) == "1001" && Peer.Owner(tcp, 50001, 8080) is null
            && Peer.Owner([tcp[1].Replace("0100007F:C350", "0200007F:C350")], 50000, 8080) is null, "peer owner");
            Check(Updater.Newer("0.4.4", new Version(0, 4, 3, 0)) && !Updater.Newer("0.4.3", new Version(0, 4, 3, 0)) && !Updater.Newer("x", new Version(1, 0)), "version order");
        }
        Console.WriteLine(failed == 0 ? "self-test OK" : $"self-test: {failed} failed");
        return failed;
    }
}

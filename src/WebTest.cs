using System.Net.Sockets;
using System.Reflection;
using System.Security.Cryptography;
using QRCoder;

/// What the browser page measured. Speeds are Mbit/s, one value per second.
public record WebReport(string? Label, double[]? Down, double[]? Up, double DownMbps, double UpMbps,
    double IdleMs, double JitterMs, double LoadedMs);

/// Sent every second while a device is testing, so this computer can watch along.
public record WebProgress(string? Label, string? Phase, double Mbps);
public record WebLive(string Peer, string Device, string Phase, double Mbps, double[] Down, double[] Up);

/// The speed test for devices without Crowflight: a second web server, open to the network.
/// It is separate from the app's own server, so nothing here can reach the local API.
public sealed class WebTest(Store store)
{
    const string Letters = "abcdefghjkmnpqrstuvwxyz23456789"; // no look-alikes: it may be typed on a TV
    static readonly byte[] Chunk = RandomNumberGenerator.GetBytes(64 * 1024);
    readonly SemaphoreSlim gate = new(1);
    readonly Dictionary<string, DateTime> saved = [];
    WebApplication? app;
    readonly Dictionary<string, (WebLive Now, DateTime Seen)> running = [];
    int port, count;

    /// Part of the address, so only people who were given the link can test or add results.
    /// Kept on disk: a bookmark on a phone or TV keeps working.
    string Key()
    {
        var file = Path.Combine(store.Folder, "web-key");
        var key = File.Exists(file) ? File.ReadAllText(file).Trim() : "";
        if (key.Length == 10 && key.All(Letters.Contains)) return key;
        key = RandomNumberGenerator.GetString(Letters, 10); // about 50 bits: not guessable over a network
        File.WriteAllText(file, key);
        return key;
    }

    public object State(IEnumerable<string> addresses)
    {
        var key = app is null ? null : Key();
        return new
        {
            running = key is not null, port, count, live = Live(),
            links = key is null ? [] : addresses.Select(a => $"http://{a}:{port}/{key}").Select(url => new { url, qr = Qr(url) }).ToArray(),
        };
    }

    /// Devices heard from in the last seconds.
    public WebLive[] Live()
    {
        lock (running)
        {
            foreach (var gone in running.Where(x => DateTime.UtcNow - x.Value.Seen > TimeSpan.FromSeconds(5)).Select(x => x.Key).ToList()) running.Remove(gone);
            return running.Values.Select(x => x.Now).ToArray();
        }
    }

    /// Like the result, this comes from the network: checked, and limited in size.
    public bool Progress(WebProgress p, string address, string agent)
    {
        if (p.Phase is not ("ping" or "down" or "up") || p.Mbps is not (>= 0 and <= 1_000_000)) return false;
        lock (running)
        {
            var old = running.TryGetValue(address, out var entry) && p.Phase != "ping" ? entry.Now : null;
            if (old is null && running.Count >= 20 && !running.ContainsKey(address)) return false;
            double[] Add(double[] list, string phase) => p.Phase == phase && list.Length < 30 ? [.. list, p.Mbps] : list;
            var label = Clean(p.Label);
            running[address] = (new WebLive(label.Length > 0 ? label : address, Device(agent, address), p.Phase, p.Mbps,
                Add(old?.Down ?? [], "down"), Add(old?.Up ?? [], "up")), DateTime.UtcNow);
            return true;
        }
    }

    static string Clean(string? label) => new string((label ?? "").Where(c => !char.IsControl(c)).Take(40).ToArray()).Trim();

    static string Device(string agent, string address) =>
        (new[] { "iPhone", "iPad", "Android", "SmartTV", "Tizen", "Web0S", "Windows", "Macintosh", "Linux" }
            .FirstOrDefault(name => agent.Contains(name, StringComparison.OrdinalIgnoreCase)) ?? "?") + $" ({address})";

    /// One string of 0 and 1 per row; the page draws it.
    public static string[] Qr(string text)
    {
        using var generator = new QRCodeGenerator();
        using var data = generator.CreateQrCode(text, QRCodeGenerator.ECCLevel.M);
        return data.ModuleMatrix.Select(row => string.Concat(row.Cast<bool>().Select(on => on ? '1' : '0'))).ToArray();
    }

    /// Null when listening, otherwise the reason.
    public async Task<string?> Start(int wanted)
    {
        if (wanted is < 1 or > 65535) return "port";
        await gate.WaitAsync();
        try
        {
            if (app is not null) return null;
            var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { ContentRootPath = AppContext.BaseDirectory });
            builder.Logging.ClearProviders(); // a phone leaving mid-test is not news
            builder.WebHost.UseUrls($"http://0.0.0.0:{wanted}");
            builder.Services.Configure<HostOptions>(o => o.ShutdownTimeout = TimeSpan.FromSeconds(1));
            var next = builder.Build();
            Map(next, Key());
            try { await next.StartAsync(); }
            catch (Exception e) when (e is IOException or SocketException)
            {
                await next.DisposeAsync();
                return e.Message;
            }
            app = next;
            port = wanted;
            return null;
        }
        finally { gate.Release(); }
    }

    public async Task Stop()
    {
        await gate.WaitAsync();
        try
        {
            if (app is null) return;
            await app.StopAsync();
            await app.DisposeAsync();
            app = null;
        }
        finally { gate.Release(); }
    }

    void Map(WebApplication web, string key)
    {
        web.Use(async (context, next) =>
        {
            context.Response.Headers.CacheControl = "no-store";
            context.Response.Headers.XContentTypeOptions = "nosniff";
            context.Response.Headers.ContentSecurityPolicy = "frame-ancestors 'none'";
            context.Response.Headers["Referrer-Policy"] = "no-referrer"; // the address holds the key
            await next();
        });
        var page = web.MapGroup("/" + key);
        page.MapGet("/", () =>
        {
            string Read(string name)
            {
                using var reader = new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream("ui." + name)!);
                return reader.ReadToEnd();
            }
            return Results.Content(Read("web.html").Replace("/*rating.js*/", Read("rating.js")), "text/html; charset=utf-8");
        });
        page.MapGet("/brand", () => store.Brand());
        page.MapGet("/ping", () => Results.NoContent());
        page.MapGet("/down", async (HttpContext context) =>
        {
            context.Response.ContentType = "application/octet-stream";
            context.Response.ContentLength = Chunk.Length * 512L; // 32 MB, the page asks again until time is up
            try
            {
                for (var i = 0; i < 512; i++) await context.Response.Body.WriteAsync(Chunk, context.RequestAborted);
            }
            catch (OperationCanceledException) { } // the page ends a phase by hanging up
        });
        page.MapPost("/up", async (HttpContext context) =>
        {
            try { await context.Request.Body.CopyToAsync(Stream.Null, context.RequestAborted); }
            catch (Exception e) when (e is IOException or OperationCanceledException) { }
        });
        page.MapPost("/live", (WebProgress p, HttpContext context) =>
            Progress(p, context.Connection.RemoteIpAddress?.ToString() ?? "?", context.Request.Headers.UserAgent.ToString()) ? Results.Ok() : Results.BadRequest());
        page.MapPost("/result", (WebReport report, HttpContext context) =>
        {
            var address = context.Connection.RemoteIpAddress?.ToString() ?? "?";
            if (ToResult(report, address, context.Request.Headers.UserAgent.ToString()) is not { } result) return Results.BadRequest();
            // one result per device every 10 s, so a loop cannot flood the history
            lock (saved) // requests run side by side: look and note in one step
            {
                if (saved.TryGetValue(address, out var last) && DateTime.UtcNow - last < TimeSpan.FromSeconds(10)) return Results.StatusCode(429);
                saved[address] = DateTime.UtcNow;
            }
            if (Net.LinkFor(address) is { } link) (result.LinkName, result.LinkMbps) = (link.Name, link.Mbps);
            store.AddResult(result);
            lock (running) running.Remove(address);
            Interlocked.Increment(ref count);
            return Results.Ok();
        });
    }

    /// The report comes from the network, so every value is checked. Null when it is not believable.
    public static Result? ToResult(WebReport r, string address, string agent)
    {
        static bool Sane(double v) => v is >= 0 and <= 1_000_000;
        if (r.Down is not { Length: > 0 and <= 30 } || r.Up is not { Length: > 0 and <= 30 }
            || !r.Down.Concat(r.Up).Concat([r.DownMbps, r.UpMbps, r.IdleMs, r.JitterMs, r.LoadedMs]).All(Sane)) return null;
        var label = Clean(r.Label);
        return new Result
        {
            Peer = label.Length > 0 ? label : address, Device = Device(agent, address), Protocol = "Web", Reverse = true, Parallel = 4,
            Points = Enumerable.Range(0, Math.Min(r.Down.Length, r.Up.Length)).Select(i => new Point(i + 1, r.Down[i], null, null, null, UpMbps: r.Up[i])).ToList(),
            ReceivedMbps = r.DownMbps, UpMbps = r.UpMbps, IdleMs = r.IdleMs, JitterMs = r.JitterMs, LoadedMs = r.LoadedMs,
        };
    }
}

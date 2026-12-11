using System.Diagnostics;
using System.Drawing;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Security.Cryptography;
using Photino.NET;

public record FileRequest(string Kind, string Content);
public record WebRequest(int Port);

public static class Program
{
    const string Site = "https://badnite.tech";
    const int WebPort = 5280;

    static bool headless; // tests must not launch other programs
    static int requests; // lets browser mode notice that its tab is gone

    // The Windows web view needs a single-threaded apartment, hence no top-level statements.
    [STAThread]
    public static int Main(string[] args)
    {
        if (args.Contains("--self-test")) return SelfTest.Run();

        if (args.Contains("--web")) return ServeWeb(args);

        // Settings must never come from whatever folder the app was started in.
        var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { ContentRootPath = AppContext.BaseDirectory });
        builder.WebHost.UseUrls("http://127.0.0.1:0"); // local only, free port
        var app = builder.Build();
        var store = new Store();
        var runner = new Runner(store);
        headless = args.Contains("--headless");
        // Only our own window learns the token: a URL fragment is never sent to the server.
        var token = Convert.ToHexString(RandomNumberGenerator.GetBytes(24));
        var web = new WebTest(store);
        Map(app, store, runner, web, token);
        var updater = new Updater("Crowflight", "Badnite-Tech-Games/crowflight", typeof(Program).Assembly.GetName().Version!, store.Folder);
        if (!headless) _ = Task.Run(updater.Check);
        app.MapGet("/api/update", () => new { possible = Updater.Possible, on = updater.On, ready = updater.Ready });
        app.MapPost("/api/update", (UpdateChoice c) => { updater.On = c.On; if (c.On) _ = Task.Run(updater.Check); });
        app.Lifetime.ApplicationStopping.Register(runner.Stop);
        // The browser fallback puts its address on a command line other users can read, so that one works only once.
        string? once = null;
        var onceGate = new Lock();
        app.MapPost("/session", (HttpContext context) =>
        {
            lock (onceGate)
            {
                if (once is null || context.Request.Headers["X-Once"] != once || !Peer.IsOurUser(context.Connection.RemoteIpAddress, context.Connection.RemotePort, context.Connection.LocalPort)) return Results.StatusCode(403);
                once = null;
                return Results.Ok(new { token });
            }
        });
        app.StartAsync().GetAwaiter().GetResult();
        var url = app.Urls.First() + "/#" + token;

        // --headless: server only (tests). --browser: no native window.
        if (headless) { Console.WriteLine(url); app.WaitForShutdown(); }
        else if (args.Contains("--browser") || !TryShowWindow(url))
        {
            once = Convert.ToHexString(RandomNumberGenerator.GetBytes(24));
            Open(app.Urls.First() + "/#once-" + once);
            _ = QuitWhenPageGone(app);
            app.WaitForShutdown();
        }

        runner.Stop();
        web.Stop().GetAwaiter().GetResult();
        app.StopAsync().GetAwaiter().GetResult();
        updater.Apply();
        return 0;
    }

    /// `--web [port]`: only the browser test, without a window, until Ctrl+C. For a server that stays on.
    static int ServeWeb(string[] args)
    {
        var next = args.SkipWhile(a => a != "--web").Skip(1).FirstOrDefault();
        var port = int.TryParse(next, out var given) ? given : WebPort;
        var web = new WebTest(new Store());
        if (web.Start(port).GetAwaiter().GetResult() is { } problem) { Console.Error.WriteLine(problem); return 1; }
        var key = File.ReadAllText(Path.Combine(new Store().Folder, "web-key"));
        foreach (var address in Addresses()) Console.WriteLine($"http://{address}:{port}/{key}");
        using var done = new ManualResetEventSlim();
        using var stop = System.Runtime.InteropServices.PosixSignalRegistration.Create(System.Runtime.InteropServices.PosixSignal.SIGINT, c => { c.Cancel = true; done.Set(); });
        using var end = System.Runtime.InteropServices.PosixSignalRegistration.Create(System.Runtime.InteropServices.PosixSignal.SIGTERM, c => { c.Cancel = true; done.Set(); });
        done.Wait();
        web.Stop().GetAwaiter().GetResult();
        return 0;
    }

    /// A closed tab cannot say goodbye. A hidden one may only poll once a minute, so wait three.
    static async Task QuitWhenPageGone(WebApplication app)
    {
        var seen = 0;
        for (var quiet = 0; quiet < 12; quiet = requests == seen ? quiet + 1 : 0)
        {
            seen = requests;
            await Task.Delay(TimeSpan.FromSeconds(15));
        }
        app.Lifetime.StopApplication();
    }

    static bool TryShowWindow(string url)
    {
        try
        {
            var window = new PhotinoWindow()
                .SetTitle("Crowflight")
                .SetUseOsDefaultSize(false)
                .SetSize(new Size(1180, 820))
                .SetMinSize(900, 640)
                .Center()
                .SetContextMenuEnabled(false)
                .SetDevToolsEnabled(false)
                .SetLogVerbosity(0);
            var icon = Path.Combine(AppContext.BaseDirectory, OperatingSystem.IsWindows() ? "crowflight.ico" : "crowflight.png");
            if (File.Exists(icon)) window.SetIconFile(icon);
            window.Load(new Uri(url));
            window.WaitForClose();
            return true;
        }
        catch (Exception e) // e.g. Linux without WebKitGTK: use the browser instead
        {
            Console.Error.WriteLine("No native window, opening the browser: " + e.Message);
            return false;
        }
    }

    static void Open(string target)
    {
        if (headless) return;
        // On Linux shell execute would run a file that happens to be marked executable.
        var start = OperatingSystem.IsWindows() ? new ProcessStartInfo(target) { UseShellExecute = true } : new ProcessStartInfo("xdg-open") { ArgumentList = { target } };
        try { Process.Start(start); }
        catch (System.ComponentModel.Win32Exception e) { Console.Error.WriteLine($"Open this yourself: {target} ({e.Message})"); }
    }

    static string Asset(string name)
    {
        using var reader = new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream("ui." + name)!);
        return reader.ReadToEnd();
    }

    /// IPv4 addresses a client on another computer could connect to.
    static string[] Addresses() => NetworkInterface.GetAllNetworkInterfaces()
        .Where(n => n.OperationalStatus == OperationalStatus.Up && n.NetworkInterfaceType != NetworkInterfaceType.Loopback)
        .OrderByDescending(n => n.GetIPProperties().GatewayAddresses.Count > 0) // the real LAN first, virtual adapters last
        .SelectMany(n => n.GetIPProperties().UnicastAddresses)
        .Where(a => a.Address.AddressFamily == AddressFamily.InterNetwork && !a.Address.ToString().StartsWith("169.254."))
        .Select(a => a.Address.ToString()).ToArray();

    static void Map(WebApplication app, Store store, Runner runner, WebTest web, string token)
    {
        // This API starts processes, so only our own page may call it.
        app.Use(async (context, next) =>
        {
            // The Host check blocks DNS rebinding.
            var local = context.Request.Host.Host == "127.0.0.1" && System.Net.IPAddress.IsLoopback(context.Connection.RemoteIpAddress!);
            var api = context.Request.Path.StartsWithSegments("/api");
            if (!local || (api && !CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(context.Request.Headers["X-Token"].ToString()), Encoding.UTF8.GetBytes(token))))
            {
                context.Response.StatusCode = 403;
                return;
            }
            context.Response.Headers.XContentTypeOptions = "nosniff";
            context.Response.Headers.ContentSecurityPolicy = "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'";
            context.Response.Headers.CacheControl = "no-store";
            if (api) Interlocked.Increment(ref requests); // only our own page keeps the browser mode alive
            await next();
        });

        app.MapGet("/", () => Results.Content(Asset("index.html"), "text/html; charset=utf-8"));
        foreach (var (file, type) in new[] { ("app.js", "text/javascript"), ("guide.js", "text/javascript"), ("export.js", "text/javascript"), ("tools.js", "text/javascript"), ("devices.js", "text/javascript"), ("brand.js", "text/javascript"), ("diag.js", "text/javascript"), ("rating.js", "text/javascript"), ("style.css", "text/css"), ("logo.svg", "image/svg+xml"), ("badnite.svg", "image/svg+xml") })
            app.MapGet("/" + file, () => Results.Content(Asset(file), type + "; charset=utf-8"));

        app.MapGet("/api/state", () => runner.State());
        app.MapGet("/api/diag/adapters", () => Diag.Adapters());
        Check("ping", async (r, c) => await Diag.Ping(r.Host!, c));
        Check("ports", async (r, c) => await Diag.Ports(r.Host!, r.Port, c));
        Check("dns", (r, c) => Diag.Lookup(r.Host!, c));
        Check("trace", async (r, c) => await Diag.Trace(r.Host!, c));
        void Check(string name, Func<DiagRequest, CancellationToken, Task<object>> run) =>
            app.MapPost("/api/diag/" + name, async (DiagRequest r, CancellationToken aborted) =>
                Iperf.Validate(new RunRequest("client", r.Host, r.Port)) is { } problem
                    ? Results.BadRequest(new { error = problem })
                    : Results.Ok(await run(r, aborted)));
        app.MapGet("/api/brand", () => store.Brand());
        app.MapPost("/api/brand", (Brand b) =>
        {
            if (!b.Valid()) return Results.BadRequest(new { error = "brand" });
            store.SaveBrand(b);
            return Results.Ok();
        });
        app.MapGet("/api/web", () => web.State(Addresses()));
        app.MapPost("/api/web", async (WebRequest r) => await web.Start(r.Port) is { } problem ? Results.BadRequest(new { error = problem }) : Results.Ok());
        app.MapDelete("/api/web", web.Stop);
        app.MapGet("/api/data", () => store.Snapshot());
        app.MapGet("/api/info", () => new
        {
            iperf = Iperf.Find(), version = Iperf.Version(), addresses = Addresses(), windows = OperatingSystem.IsWindows(),
            app = typeof(Program).Assembly.GetName().Version!.ToString(3), data = store.Folder,
        });
        app.MapPost("/api/command", (RunRequest r) => Iperf.Validate(r) is { } problem
            ? Results.BadRequest(new { error = problem })
            // the two arguments only Crowflight needs are left out of the shown command
            : Results.Ok(new { command = "iperf3 " + string.Join(' ', Iperf.Args(r).Where(a => a is not ("--json-stream" or "--forceflush"))) }));
        app.MapPost("/api/start", (RunRequest r) => runner.Start(r) is { } problem ? Results.BadRequest(new { error = problem }) : Results.Ok());
        app.MapPost("/api/stop", () => runner.Stop());
        app.MapPost("/api/mtu", (RunRequest r, CancellationToken aborted) => Iperf.Validate(r with { Mode = "client" }) is { } problem
            ? Results.BadRequest(new { error = problem })
            : Results.Ok(new { mtu = Net.PathMtu(r.Host!, aborted) }));
        app.MapPost("/api/targets", (Target t) =>
        {
            if (string.IsNullOrWhiteSpace(t.Name) || Iperf.Validate(new RunRequest("client", t.Host, t.Port)) is not null)
                return Results.BadRequest(new { error = "target" });
            store.SaveTarget(t);
            return Results.Ok();
        });
        app.MapDelete("/api/targets", (string name) => store.DeleteTarget(name));
        app.MapDelete("/api/history", () => store.ClearHistory());
        app.MapDelete("/api/history/{id}", (string id) => store.DeleteResult(id));
        app.MapPost("/api/settings", (Settings s) => store.SaveSettings(s));
        // A file on disk works in every web view; blob downloads do not.
        app.MapPost("/api/export", (FileRequest r) =>
        {
            if (r.Content is null || r.Kind is not ("html" or "csv" or "png" or "pdf")) return Results.BadRequest(new { error = "kind" });
            var folder = Path.Combine(store.Folder, "reports");
            Directory.CreateDirectory(folder);
            var path = Path.Combine(folder, $"crowflight-{DateTime.Now:yyyyMMdd-HHmmss-fff}.{r.Kind}");
            // pictures and PDFs arrive as base64, text as it is
            if (r.Kind is "png" or "pdf")
            {
                var bytes = new byte[r.Content.Length];
                if (!Convert.TryFromBase64String(r.Content, bytes, out var length)) return Results.BadRequest(new { error = "content" });
                ReadOnlySpan<byte> magic = r.Kind == "png" ? [0x89, 0x50, 0x4E, 0x47] : "%PDF"u8;
                if (!bytes.AsSpan(0, length).StartsWith(magic)) return Results.BadRequest(new { error = "content" });
                File.WriteAllBytes(path, bytes[..length]);
            }
            else File.WriteAllText(path, r.Content, new System.Text.UTF8Encoding(encoderShouldEmitUTF8Identifier: true));
            Open(path);
            return Results.Ok(new { path });
        });
        app.MapPost("/api/site", () => Open(Site));
        app.MapPost("/api/quit", () => { app.Lifetime.StopApplication(); });
    }
}

record UpdateChoice(bool On);

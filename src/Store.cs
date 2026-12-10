using System.Text.Json;

/// Test holds the form values saved with an address.
public record Target(string Name, string Host, int Port, Dictionary<string, string>? Test = null);

public record Settings(string Lang = "", string Theme = "", string Unit = "", int Expected = 0, bool Remember = true,
    Dictionary<string, string>? Last = null);

/// The user's own name, logo and colour on the browser test page and the reports. Empty means Crowflight's.
public record Brand(string Name = "", string Subtitle = "", string Org = "", string Color = "", string Logo = "")
{
    /// Shown to other devices, so only plain text, a #rrggbb colour and a small PNG get in.
    public bool Valid() => Name is { Length: <= 60 } && Subtitle is { Length: <= 100 } && Org is { Length: <= 60 }
        && Color is not null && (Color == "" || Color.Length == 7 && Color[0] == '#' && Color[1..].All(char.IsAsciiHexDigit))
        && Logo is { Length: <= 400_000 } && (Logo == "" || IsPng(Logo));

    static bool IsPng(string url)
    {
        const string prefix = "data:image/png;base64,";
        if (!url.StartsWith(prefix, StringComparison.Ordinal)) return false;
        var bytes = new byte[url.Length];
        return Convert.TryFromBase64String(url[prefix.Length..], bytes, out var length)
            && bytes.AsSpan(0, length).StartsWith((ReadOnlySpan<byte>)[0x89, 0x50, 0x4E, 0x47]);
    }
}

public class Data
{
    public Settings Settings { get; set; } = new();
    public List<Target> Targets { get; set; } = [];
    public List<Result> History { get; set; } = [];
}

/// Settings, saved targets and test history in one JSON file.
// shortcut: whole file is rewritten and history capped at 500 own tests, 300 browser and 300 incoming tests; move to SQLite if that is too small.
public class Store
{
    static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    readonly Lock gate = new();
    readonly string path;
    Data data = new();

    public Store(string? file = null)
    {
        path = file ?? Path.Combine(DefaultFolder(), "data.json");
        Directory.CreateDirectory(Folder);
        // history and the browser test key are not for other users of this machine
        if (!OperatingSystem.IsWindows() && file is null) File.SetUnixFileMode(Folder, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        Load();
    }

    void Load()
    {
        if (!File.Exists(path)) return;
        try { data = JsonSerializer.Deserialize<Data>(File.ReadAllText(path), Json) ?? new(); }
        catch (JsonException) { File.Move(path, path + ".bad", overwrite: true); } // keep it, never overwrite user data
    }

    public string Folder => Path.GetDirectoryName(path)!;

    /// A "portable" file next to the app keeps all data in its own folder (USB stick use).
    static string DefaultFolder() => File.Exists(Path.Combine(AppContext.BaseDirectory, "portable"))
        ? Path.Combine(AppContext.BaseDirectory, "data")
        : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData, Environment.SpecialFolderOption.Create), "Crowflight");

    public Brand Brand()
    {
        var file = Path.Combine(Folder, "brand.json");
        try { return File.Exists(file) && JsonSerializer.Deserialize<Brand>(File.ReadAllText(file), Json) is { } b && b.Valid() ? b : new(); }
        catch (Exception e) when (e is JsonException or IOException) { return new(); }
    }

    public void SaveBrand(Brand b) => File.WriteAllText(Path.Combine(Folder, "brand.json"), JsonSerializer.Serialize(b, Json));

    public void SaveSettings(Settings s) => Change(() => data.Settings = s);

    public Data Snapshot()
    {
        lock (gate) return new Data { Settings = data.Settings, Targets = [.. data.Targets], History = [.. data.History] };
    }

    public void AddResult(Result r) => Change(() =>
    {
        data.History.Insert(0, r);
        // separate limits: what arrives from the network must never push out the tests run here
        static int Kind(Result x) => x.Protocol == "Web" ? 1 : x.Incoming ? 2 : 0;
        foreach (var old in data.History.Where(x => Kind(x) == Kind(r)).Skip(Kind(r) == 0 ? 500 : 300).ToList()) data.History.Remove(old);
    });

    public void SaveTarget(Target t) => Change(() =>
    {
        data.Targets.RemoveAll(x => x.Name == t.Name);
        data.Targets.Add(t);
    });

    public void DeleteTarget(string name) => Change(() => data.Targets.RemoveAll(x => x.Name == name));

    public void ClearHistory() => Change(() => data.History.Clear());

    public void DeleteResult(string id) => Change(() => data.History.RemoveAll(x => x.Id == id));

    void Change(Action change)
    {
        lock (gate)
        {
            Load(); // a second window may have written since we last did
            change();
            var next = $"{path}.{Environment.ProcessId}.tmp"; // a second window writes its own
            File.WriteAllText(next, JsonSerializer.Serialize(data, Json));
            File.Move(next, path, overwrite: true);
        }
    }
}

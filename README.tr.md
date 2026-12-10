<p align="center"><img src="assets/crowflight.png" width="96" alt="Crowflight logosu"></p>
<h1 align="center">Crowflight</h1>
<p align="center"><a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><img src="https://img.shields.io/github/v/release/Badnite-Tech-Games/crowflight?label=s%C3%BCr%C3%BCm" alt=""></a> <a href="https://github.com/Badnite-Tech-Games/crowflight/releases"><img src="https://img.shields.io/github/downloads/Badnite-Tech-Games/crowflight/total?label=indirme" alt=""></a> <a href="LICENSE"><img src="https://img.shields.io/badge/lisans-MIT-blue" alt=""></a> <a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux-555" alt=""></a> <a href="https://dotnet.microsoft.com"><img src="https://img.shields.io/badge/.NET-11-512BD4" alt=""></a></p>
<p align="center">Ağınızın gerçek hızını ölçen <a href="https://github.com/esnet/iperf">iperf3</a> masaüstü uygulaması.<br>Windows ve Linux için ücretsiz ve açık kaynak. Geliştiren: <a href="https://badnite.tech/software/tr/#crowflight">badnite.tech</a></p>
<p align="center"><a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><b>İndir</b></a> · <a href="https://badnite.tech/software/tr/#crowflight">Web sayfası</a> · <a href="README.md">English</a></p>

![Crowflight](docs/screenshots/tr/test.png)

## Özellikler

**Test**
- TCP ve UDP: upload, download veya ikisi birden, 128 stream’e kadar
- Tek tuşla test profilleri ve kendi kayıtlı profilleriniz
- Bitrate limiti, omit, window boyutu, DSCP marking, zamanlı tekrar
- 8 porta kadar server modu; yalın `iperf3 -s` ile de çalışır

**Ölçüm**
- Saniyelik throughput, ortalama, peak, minimum ve kararlılık
- Ping, jitter ve yük altında latency (bufferbloat)
- Packet loss, retransmit ve ağ kartınızın link hızı

**Tarayıcı testi**
- Telefon, tablet ve TV QR okutup test eder, kurulum gerekmez
- Download, upload, ping, jitter ve yük altında latency
- Odayı yazın, karşılaştırın: konum başına çubuklar ve öncekine göre fark
- Telefondaki testi bilgisayardan canlı izleyin
- Not, bağlantının neye yettiği ve sonucu resim olarak kaydetme
- Yalnız sunucu modu: `crowflight --web`

**Araçlar**
- Tek tuşla full test
- Maksimum UDP hızı ve path MTU
- Ping, port kontrolü, DNS sorgusu ve traceroute
- Bu bilgisayarın ağ ayarları

**Sonuçlar**
- Sade bir değerlendirme, beklenen hıza göre pass/fail
- Geçmiş, trend grafiği ve yan yana karşılaştırma
- PDF, PNG, HTML ve CSV çıktısı, bit veya byte

**Size özel**
- Test sayfasında ve raporlarda sizin başlığınız, logonuz ve renginiz
- 7 tema, Türkçe ve İngilizce
- Yerleşik rehber

## Ekran görüntüleri

| | |
|---|---|
| ![](docs/screenshots/tr/devices.png) | ![](docs/screenshots/tr/tools.png) |
| ![](docs/screenshots/tr/rooms.png) | <img src="docs/screenshots/tr/phone.png" width="260" alt=""> |
| ![](docs/screenshots/tr/history.png) | ![](docs/screenshots/tr/guide.png) |

## Kurulum

| Sistem | [Dosya](https://github.com/Badnite-Tech-Games/crowflight/releases/latest) |
|---|---|
| Windows 10 / 11 | `…-windows-x64-setup.exe` |
| Windows, portable | `…-windows-x64-portable.zip` |
| Debian / Ubuntu | `crowflight_…_amd64.deb` |
| Linux, portable | `…-linux-x64-portable.tar.gz` |

Linux’ta iperf3 3.17 veya üstü gerekir. Windows dosyaları kod imzalı değildir: **Ek bilgi**, ardından **Yine de çalıştır**.

Tarayıcı testi sayfası düz HTTP’dir ve linki bilen ağdaki herkese açıktır. Yalnızca yetkili olduğunuz ağları test edin.

## Nasıl çalışır
```
Pencere (sistemin web görünümü)  ──►  127.0.0.1'de yerel sunucu  ──►  iperf3  ──►  karşı bilgisayar
Telefon / TV tarayıcısı          ──►  yerel ağda tarayıcı testi (yalnız açıkken)
```

## Otomatik güncelleme
Kurulu Windows sürümü açılışta son sürümü kontrol eder, kurulum dosyasını arka planda indirir, ECDSA P-256 imzasını doğrular ve uygulamayı kapattığınızda kurar. İmzasız ya da değiştirilmiş dosya asla çalıştırılmaz. Portable ve Linux paketleri elle güncellenir.

## Kullanılan diller ve araçlar
| Bölüm | Dil ve araç |
|---|---|
| Uygulama çekirdeği | C#, .NET 11, ASP.NET Core minimal API |
| Pencere | Photino.NET (Windows’ta WebView2, Linux’ta WebKitGTK) |
| Arayüz | JavaScript, HTML, CSS; framework yok |
| Ölçüm | iperf3 |
| QR kod | QRCoder |
| Paketleme | NSIS, Bash, PowerShell |

## Klasör yapısı
| Klasör | İçerik |
|---|---|
| `src/` | Test yürütücü, iperf3, tarayıcı testi sunucusu, güncelleyici, self-test |
| `ui/` | Arayüz ve telefon sayfası |
| `packaging/` | Kurulum, .deb, imzalama, üçüncü taraf lisansları |

## Derleme
.NET 11 SDK gerekir.
```bash
dotnet run                  # uygulamayı başlat
dotnet run -- --self-test   # testler
bash packaging/build.sh     # tüm paketler
```

## Gizlilik
Crowflight sizinle ya da testlerinizle ilgili hiçbir veri göndermez. Kurulu Windows sürümü açılışta GitHub'a yeni sürüm olup olmadığını sorar; Ayarlar'dan kapatabilirsiniz. Testler yalnız sizin seçtiğiniz bilgisayarlara yapılır.

## Kod imzalama politikası
Windows dosyaları henüz kod imzalı değil. Açık kaynak projelere ücretsiz imza veren SignPath Foundation programına başvurmayı planlıyoruz.
Kod yazan, inceleyen ve sürüm onaylayanlar: [Badnite-Tech-Games](https://github.com/Badnite-Tech-Games) kuruluşunun sahipleri.

## Lisans

[MIT](LICENSE). Pakete dahil bileşenler: [THIRD-PARTY.md](packaging/THIRD-PARTY.md).

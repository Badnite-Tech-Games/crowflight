const TEXT = {
  en: { throughputTools: 'Throughput', diagTools: 'Diagnostics', diagHint: 'These check the host above and need no server on the other side.', myNetwork: 'This computer’s network', refresh: 'Refresh', run: 'Run', measuring: 'Measuring', pingTool: 'Ping', pingToolHint: '20 pings: loss, latency and jitter.', portTool: 'Port check', portToolHint: 'SSH, DNS, HTTP, HTTPS, SMB, RDP and the port above.', dnsTool: 'DNS lookup', dnsToolHint: 'Addresses of a name, or the name of an address, and how long it took.', traceTool: 'Traceroute', traceToolHint: 'The routers on the way to the host.', traceNone: 'No route information. The system may not allow it.', open: 'Open', closed: 'No answer', address: 'Address', hostName: 'Host name', answerTime: 'Answer time', gateway: 'Gateway', brand: 'Your branding', brandHint: 'Shown on the browser test page, on reports and at the top left. Leave empty for Crowflight’s own.', brandName: 'Title', brandSubtitle: 'Subtitle', brandOrg: 'Company or department', brandColor: 'Colour', brandLogo: 'Logo', brandReset: 'Remove branding', devices: 'Browser test', webStart: 'Start', webShow: 'Show QR code', autoUpdate: 'Update automatically', updateReady: 'Version {0} is downloaded. It installs when you close the app.', webOff: 'Press the button, then scan the code with your phone.', webHint: 'Phones, tablets and TVs test their link to this computer in the browser, with nothing to install. Results go to History. Anyone on your network who has the link can use it until you press Stop.', webScan: 'Scan the code, or open the address on the other device.', webFirewall: 'If the page does not open, allow Crowflight through Windows Firewall on private networks.', webPlace: 'Place or address', webDevice: 'Device', webVerdict: 'Result', webWay: 'Download + upload', vBrowser: 'Browser test: the device and its browser can limit the result. Confirm a low value with an iperf3 test.', tools: 'Tools', toolsHint: 'These run against the host above. The other side must have an iperf3 server running.', checkup: 'Full test', checkupHint: 'Upload, download, VoIP quality (UDP) and path MTU in about 40 seconds, as one report.', checkupRun: 'Run full test',
    finder: 'Maximum UDP throughput', finderHint: 'Searches for the highest UDP rate with at most 1% packet loss. Takes about a minute and saturates the link.', ceiling: 'Upper limit, Mbit/s', finderRun: 'Start search', found: '{0} passes with 1% loss or less.', foundNone: 'Packet loss even at 1 Mbit/s.',
    mtu: 'Path MTU', mtuHint: 'The largest packet that reaches the host without fragmentation. Uses ICMP (ping).', mtuRun: 'Measure MTU', mtuStandard: '{0} bytes: standard Ethernet MTU.', mtuJumbo: '{0} bytes: jumbo frames pass.', mtuSmall: '{0} bytes: below standard, expected over VPN, tunnels or PPPoE.', mtuNone: 'Could not measure. The host may not answer ICMP.',
    needHost: 'Enter the server address first.', cancelled: 'Stopped.', dscp: 'QoS marking (DSCP)', dscpHint: 'Windows usually ignores this mark. Check with a packet capture before trusting a QoS result.', ports: 'Number of ports (one client each)',
    latency: 'Latency under load', gLag: 'High latency', vLatency: 'Latency: {0} ms idle, {1} ms under load.', vBloat: 'Bufferbloat: latency rises from {0} ms to {1} ms under load. VoIP and gaming suffer while the link is busy.', vCard: 'This computer’s NIC ({0}) links at {1}.', vSlowCard: 'This computer’s NIC ({0}) links at only {1}. Check the cable and the switch port.', vCygwin: 'On Windows iperf3 runs on a Cygwin layer and can under-report throughput at this speed.', card: 'NIC link speed',
    test: 'Test', history: 'History', guide: 'Guide', settings: 'Settings', mode: 'Mode', client: 'Client', server: 'Server', host: 'Server address', hostHint: '192.168.1.10',
    protocol: 'Protocol', direction: 'Direction', upload: 'Upload', download: 'Download', both: 'Bidir', duration: 'Duration (s)', streams: 'Streams', kind: 'Test profile',
    advanced: 'Advanced and repeat', limit: 'Bitrate limit (Mbit/s)', warmup: 'Omit (s)', window: 'Window (KB)', advancedHint: '0 means default. UDP without a limit is sent at 100 Mbit/s.',
    repeat: 'Repeat the test every', repeatOff: 'Do not repeat', nextRun: 'Next test in {0}. Press Stop to end repeating.', copy: 'Copy', copied: 'Copied',
    start: 'Start test', listen: 'Start server', stop: 'Stop', keys: 'Enter starts, Esc stops', saveTarget: 'Save host and settings as a profile', targetName: 'Profile name', save: 'Save', remove: 'Remove', confirm: 'Really remove?',
    serverHelp: 'On the other computer, choose Client and enter one of these. Press one to copy it.', firewall: 'If it cannot connect, allow iperf3 through Windows Firewall on this computer.', mainLan: 'main network',
    pConnect: 'Connect', pMeasure: 'Measure', pDone: 'Result',
    thisPc: 'This computer', anyClient: 'Waiting for a client', ready: 'Ready when you are.', connecting: 'Connecting…', running: 'Measuring, {0} s left', listening: 'Listening. Start a test from another computer.', done: 'Test finished.', receiving: 'A client is testing…',
    progress: 'Test progress', chart: 'Throughput per second', average: 'Average', peak: 'Peak', lowest: 'Minimum', jitter: 'Jitter', loss: 'Packet loss', retr: 'Retransmits', stability: 'Stability', moved: 'Data transferred', target: 'Target',
    again: 'Run again', image: 'PNG', details: 'Details', select: 'Compare', filter: 'Host filter', all: 'All hosts',
    compareHint: 'Tick two tests to draw them together. Press a row for details.', tests: 'Tests', best: 'Best', latest: 'Latest', trend: 'Result of each test over time', comparing: 'Comparison',
    saved: 'Saved to ', time: 'Time', speed: 'Throughput', empty: 'No tests yet. Run one on the Test page and it appears here.',
    appearance: 'Appearance', testing: 'Testing', data: 'Data', language: 'Language', theme: 'Theme', themeSystem: 'Auto', themeDark: 'Dark', themeLight: 'Light', themeClassic: 'Badnite', themeGraphite: 'Graphite', themeMidnight: 'Midnight', themeContrast: 'High contrast',
    units: 'Throughput unit', autoBit: 'Automatic (bit)', autoByte: 'Automatic (byte)', expected: 'Expected throughput', none: 'None', expectedHint: 'With a value set, each TCP result says passed or failed (90% of it passes).',
    remember: 'Remember my last test settings', clear: 'Delete all history', clearConfirm: 'Press again to delete all history',
    version: 'Version', engine: 'iperf3', dataFolder: 'Data folder', madeBy: 'Made by',
    missing: 'iperf3 was not found. Install iperf3 3.17 or newer, or put it next to this app.', old: 'This iperf3 is too old, version 3.17 or newer is needed. Found: ', invalid: 'Check this value: ',
    eBusy: 'The server is busy with another test. iperf3 serves one test at a time: wait, or start a second server on another port.',
    eRefused: 'Nothing is listening there. Start Crowflight or iperf3 in server mode on that computer and check the port.',
    eTimeout: 'No answer. Check the address, and that the firewall allows the port (TCP, and UDP for UDP tests).',
    eName: 'That server name cannot be found. Check the spelling or use the IP address.', ePort: 'This port is already in use. Choose another port.',
    gPass: 'Pass', gFail: 'Fail', gGood: 'Steady', gFair: 'Uneven', gBad: 'Unstable', gClean: 'Clean', gLossy: 'Lossy', gOk: 'Measured',
    vPass: 'Reached {0}% of the expected {1}.', vShare: 'About {0}% of a {1} link. Real links top out near 94%.', vFar: 'Well below a {0} link. Check cable, port speed and Wi-Fi signal, or try 4 streams.',
    vStreams: 'Windows with one stream can hold a fast link back. Try 4 or more streams.', vUneven: 'The slowest second was under half of the average.', vSteady: 'Throughput stayed stable for the whole test.',
    vLoss: '{0}% of packets were lost. Above 1% hurts voice and video.', vUdpOk: 'The link carried this UDP rate cleanly. Raise the limit to find where loss starts.',
    qQuick: 'Quick check', qQuickD: 'TCP, 10 s', qFull: 'High-speed link', qFullD: '8 streams, 15 s', qBoth: 'Bidirectional', qBothD: 'Up and down at once', qVoice: 'VoIP / video', qVoiceD: 'UDP 10 Mbit/s', qSoak: 'Stability', qSoakD: '60 s watch', qWifi: 'Wi-Fi', qWifiD: 'Download, 30 s' },
  tr: { throughputTools: 'Throughput', diagTools: 'Teşhis', diagHint: 'Yukarıdaki host’u kontrol eder, karşı tarafta server gerekmez.', myNetwork: 'Bu bilgisayarın ağı', refresh: 'Yenile', run: 'Çalıştır', measuring: 'Ölçülüyor', pingTool: 'Ping', pingToolHint: '20 ping: loss, latency ve jitter.', portTool: 'Port kontrolü', portToolHint: 'SSH, DNS, HTTP, HTTPS, SMB, RDP ve yukarıdaki port.', dnsTool: 'DNS sorgusu', dnsToolHint: 'Adın adresleri ya da adresin adı, yanıt süresiyle.', traceTool: 'Traceroute', traceToolHint: 'Host’a giden yoldaki router’lar.', traceNone: 'Yol bilgisi alınamadı. Sistem izin vermiyor olabilir.', open: 'Açık', closed: 'Yanıt yok', address: 'Adres', hostName: 'Host adı', answerTime: 'Yanıt süresi', gateway: 'Gateway', brand: 'Kendi markanız', brandHint: 'Tarayıcı testi sayfasında, raporlarda ve sol üstte görünür. Boş bırakırsanız Crowflight’ınki kullanılır.', brandName: 'Başlık', brandSubtitle: 'Alt başlık', brandOrg: 'Şirket veya birim', brandColor: 'Renk', brandLogo: 'Logo', brandReset: 'Markayı kaldır', devices: 'Tarayıcı testi', webStart: 'Başlat', webShow: 'QR kodu göster', autoUpdate: 'Otomatik güncelle', updateReady: '{0} sürümü indirildi. Uygulamayı kapatınca kurulacak.', webOff: 'Düğmeye bas, sonra kodu telefonunla okut.', webHint: 'Telefon, tablet ve TV bu bilgisayara olan bağlantısını tarayıcıdan test eder, kurulum gerekmez. Sonuçlar Geçmiş’e düşer. Durdur’a basana kadar ağınızda linki bilen herkes kullanabilir.', webScan: 'Kodu okutun ya da adresi diğer cihazda açın.', webFirewall: 'Sayfa açılmazsa Windows Firewall’da Crowflight’a özel ağlarda izin verin.', webPlace: 'Konum veya adres', webDevice: 'Cihaz', webVerdict: 'Sonuç', webWay: 'Download + upload', vBrowser: 'Tarayıcı testi: cihaz ve tarayıcı sonucu sınırlayabilir. Düşük değeri iperf3 testiyle doğrulayın.', tools: 'Araçlar', toolsHint: 'Testler yukarıdaki host’a yapılır. Karşı tarafta iperf3 server çalışıyor olmalı.', checkup: 'Full test', checkupHint: 'Upload, download, VoIP kalitesi (UDP) ve path MTU yaklaşık 40 saniyede, tek raporda.', checkupRun: 'Full test başlat',
    finder: 'Maksimum UDP throughput', finderHint: 'Packet loss %1’i aşmayan en yüksek UDP hızını arar. Yaklaşık bir dakika sürer ve hattı doldurur.', ceiling: 'Üst sınır, Mbit/s', finderRun: 'Taramayı başlat', found: '{0} en fazla %1 loss ile geçiyor.',
    foundNone: '1 Mbit/s’de bile packet loss var.', mtu: 'Path MTU', mtuHint: 'Hedefe fragmentation olmadan ulaşan en büyük paket. ICMP (ping) kullanır.', mtuRun: 'MTU ölç', mtuStandard: '{0} byte: standart Ethernet MTU.',
    mtuJumbo: '{0} byte: jumbo frame geçiyor.', mtuSmall: '{0} byte: standardın altında. VPN, tünel veya PPPoE’de beklenir.', mtuNone: 'Ölçülemedi. Hedef ICMP’ye yanıt vermiyor olabilir.', needHost: 'Önce server adresini girin.', cancelled: 'Durduruldu.',
    dscp: 'QoS marking (DSCP)', dscpHint: 'Windows bu işareti genellikle uygulamaz. QoS sonucuna güvenmeden önce packet capture ile doğrulayın.', ports: 'Port sayısı (port başına bir client)', latency: 'Yük altında latency', gLag: 'Yüksek latency',
    vLatency: 'Latency: boşta {0} ms, yük altında {1} ms.', vBloat: 'Bufferbloat: latency {0} ms’den yük altında {1} ms’ye çıkıyor. Hat doluyken VoIP ve oyun trafiği etkilenir.', vCard: 'Bu bilgisayarın NIC’i ({0}) {1} link hızında.', vSlowCard: 'Bu bilgisayarın NIC’i ({0}) yalnızca {1} link hızında. Kabloyu ve switch portunu kontrol edin.', vCygwin: 'Windows’ta iperf3 Cygwin katmanı üzerinden çalışır, bu hızlarda throughput’u düşük gösterebilir.',
    card: 'NIC link hızı', test: 'Test', history: 'Geçmiş', guide: 'Rehber', settings: 'Ayarlar',
    mode: 'Mod', client: 'Client', server: 'Server', host: 'Server adresi (host)', hostHint: '192.168.1.10',
    protocol: 'Protokol', direction: 'Yön', upload: 'Upload', download: 'Download', both: 'Bidir',
    duration: 'Süre (sn)', streams: 'Stream', kind: 'Test profili', advanced: 'Gelişmiş ayarlar ve tekrar', limit: 'Bitrate limiti (Mbit/s)',
    warmup: 'Omit (sn)', window: 'Window (KB)', advancedHint: '0 = varsayılan. Limit verilmeyen UDP testi 100 Mbit/s ile gönderilir.', repeat: 'Testi periyodik tekrarla', repeatOff: 'Kapalı',
    nextRun: 'Sonraki test {0} sonra. Tekrarı bitirmek için Durdur’a basın.', copy: 'Kopyala', copied: 'Kopyalandı', start: 'Testi başlat', listen: 'Server’ı başlat',
    stop: 'Durdur', keys: 'Enter başlatır, Esc durdurur', saveTarget: 'Host ve ayarları profil olarak kaydet', targetName: 'Profil adı', save: 'Kaydet',
    remove: 'Sil', confirm: 'Silinsin mi?', serverHelp: 'Client tarafında bu adreslerden birini girin. Kopyalamak için üzerine basın.', firewall: 'Bağlantı kurulamazsa bu bilgisayarda Windows Firewall’da iperf3’e izin verin.', mainLan: 'varsayılan arayüz',
    pConnect: 'Bağlantı', pMeasure: 'Ölçüm', pDone: 'Sonuç', thisPc: 'Bu bilgisayar', anyClient: 'Client bekleniyor',
    ready: 'Hazır.', connecting: 'Bağlanılıyor…', running: 'Ölçülüyor, {0} sn kaldı', listening: 'Dinleniyor. Client tarafından testi başlatın.', done: 'Test tamamlandı.',
    receiving: 'Client test yapıyor…', progress: 'Test ilerlemesi', chart: 'Saniyelik throughput', average: 'Ortalama', peak: 'Peak',
    lowest: 'Minimum', jitter: 'Jitter', loss: 'Packet loss', retr: 'Retransmit', stability: 'Kararlılık',
    moved: 'Transfer edilen veri', target: 'Hedef', again: 'Tekrar çalıştır', image: 'PNG', details: 'Detay',
    select: 'Karşılaştır', filter: 'Host filtresi', all: 'Tüm hostlar', compareHint: 'Karşılaştırmak için iki testi işaretleyin. Detay için satıra basın.', tests: 'Test sayısı',
    best: 'En yüksek', latest: 'Son test', trend: 'Test sonuçlarının zaman içindeki seyri', comparing: 'Karşılaştırma', saved: 'Kaydedildi: ',
    time: 'Zaman', speed: 'Throughput', empty: 'Henüz kayıtlı test yok. Test sayfasından bir test çalıştırın.', appearance: 'Görünüm', testing: 'Test',
    data: 'Veri', language: 'Dil', theme: 'Tema', themeSystem: 'Otomatik', themeDark: 'Koyu', themeClassic: 'Badnite', themeGraphite: 'Grafit',
    themeLight: 'Açık', themeMidnight: 'Midnight', themeContrast: 'Yüksek kontrast', units: 'Throughput birimi', autoBit: 'Otomatik (bit)',
    autoByte: 'Otomatik (byte)', expected: 'Beklenen throughput', none: 'Yok', expectedHint: 'Değer seçilirse her TCP sonucu pass/fail olarak değerlendirilir (%90 ve üstü pass).', remember: 'Son test ayarlarını hatırla',
    clear: 'Tüm geçmişi sil', clearConfirm: 'Silmek için tekrar basın', version: 'Sürüm', engine: 'iperf3', dataFolder: 'Veri klasörü',
    madeBy: 'Geliştirici', missing: 'iperf3 bulunamadı. iperf3 3.17 veya üstünü kurun ya da uygulama klasörüne koyun.', old: 'iperf3 sürümü eski, 3.17 veya üstü gerekli. Bulunan: ', invalid: 'Geçersiz değer: ', eBusy: 'Server başka bir testle meşgul. iperf3 aynı anda tek test çalıştırır: bekleyin ya da başka portta ikinci bir server açın.',
    eRefused: 'Bağlantı reddedildi (connection refused). Karşı tarafta Crowflight veya iperf3 server’ı başlatın ve portu kontrol edin.', eTimeout: 'Bağlantı zaman aşımına uğradı. Adresi ve firewall’da portun açık olduğunu kontrol edin (TCP; UDP testinde UDP de).', eName: 'Host adı çözümlenemedi. Yazımı kontrol edin veya IP adresi kullanın.', ePort: 'Port kullanımda. Başka bir port seçin.', gPass: 'Pass',
    gFail: 'Fail', gGood: 'Kararlı', gFair: 'Dalgalı', gBad: 'Kararsız', gClean: 'Temiz',
    gLossy: 'Loss yüksek', gOk: 'Ölçüldü', vPass: 'Beklenen {1} değerinin %{0} kadarına ulaşıldı.', vShare: '{1} link’in yaklaşık %{0} kadarı. Gerçek hatlarda tavan %94 civarıdır.', vFar: '{0} link’in çok altında. Kabloyu, port hızını (speed/duplex) ve Wi-Fi sinyalini kontrol edin ya da 4 stream deneyin.',
    vStreams: 'Windows’ta tek stream yüksek hızlı hattı dolduramayabilir. 4 veya daha fazla stream deneyin.', vUneven: 'En düşük saniye ortalamanın yarısının altında kaldı.', vSteady: 'Throughput test boyunca kararlıydı.', vLoss: 'Packet loss %{0}. %1 üstü VoIP ve video kalitesini bozar.', vUdpOk: 'Hat bu UDP bitrate’ini sorunsuz taşıdı. Loss’un başladığı noktayı bulmak için limiti yükseltin.',
    qQuick: 'Hızlı test', qQuickD: 'TCP, 10 sn', qFull: 'Yüksek hızlı link', qFullD: '8 stream, 15 sn', qBoth: 'Bidirectional',
    qBothD: 'Upload ve download birlikte', qVoice: 'VoIP / video', qVoiceD: 'UDP 10 Mbit/s', qSoak: 'Kararlılık', qSoakD: '60 sn izleme',
    qWifi: 'Wi-Fi', qWifiD: 'Download, 30 sn' },
};

const BASE = { protocol: 'TCP', direction: 'up', duration: 10, parallel: 1, bandwidth: 0, omit: 0, window: 0, dscp: '' };
const PRESETS = { qQuick: {}, qFull: { parallel: 8, duration: 15, omit: 2 }, qBoth: { direction: 'both', parallel: 4 }, qVoice: { protocol: 'UDP', bandwidth: 10, duration: 20 }, qSoak: { duration: 60 }, qWifi: { direction: 'down', duration: 30, parallel: 4 } };
const THEMES = [['', 'themeSystem', '#161618', '#f5f5f7'], ['dark', 'themeDark', '#222225', '#409cff'], ['light', 'themeLight', '#f5f5f7', '#0071e3'], ['midnight', 'themeMidnight', '#000', '#64d2ff'], ['classic', 'themeClassic', '#1a170f', '#9ccbff'], ['graphite', 'themeGraphite', '#2c2c2e', '#ff9f0a'], ['contrast', 'themeContrast', '#000', '#ff0']];

const $ = (id) => document.getElementById(id);
const form = $('form');
let token = location.hash.slice(1) || sessionStorage.getItem('token');
// the browser fallback hands over a key that works once and gets the real one for it
const session = token?.startsWith('once-')
  ? fetch('/session', { method: 'POST', headers: { 'X-Once': token.slice(5) } }).then((r) => r.json()).then((r) => {
    token = r.token;
    sessionStorage.setItem('token', token);
    history.replaceState(null, '', location.pathname);
  }).catch(() => { token = sessionStorage.getItem('token'); })
  : null;
if (!session) sessionStorage.setItem('token', token);
let data = { settings: {}, targets: [], history: [] };
let info = { addresses: [] };
let prefs = { lang: navigator.language.startsWith('tr') ? 'tr' : 'en', theme: '', unit: '', expected: 0, remember: true, last: null };
let lang = prefs.lang;
let state = null;
let picked = [];
let openId = '';
let planned = { host: '', duration: 10 };
let lastKey = '';
let problem = '';
let shownError = false;
let repeatTimer = 0;
let nextRunAt = 0;
let starting = false; // a start request is on its way
let toolBusy = false; // a check or search from the Tools page is running
const t = (key, ...values) => values.reduce((text, v, i) => text.replaceAll(`{${i}}`, () => v), TEXT[lang][key]);

async function api(path, method = 'GET', body, signal) {
  if (session) await session;
  const res = await fetch('/api/' + path, { method, signal, headers: { 'X-Token': token, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (e) { if (res.ok) throw e; } // an error page is not JSON
  if (!res.ok) throw new Error(json?.error || res.status);
  return json;
}

function el(tag, text, props = {}) {
  const node = document.createElement(tag);
  node.textContent = text ?? '';
  Object.assign(node, props);
  return node;
}
const add = (node, ...children) => { node.append(...children); return node; };

function svg(tag, attrs, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text != null) node.textContent = text;
  return node;
}

/* ── numbers ── */
const fmt = (v, digits = 1) => v == null ? '–' : Number(v).toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** How many of each unit one Mbit/s is. Bytes are decimal: 8 Mbit/s = 1 MB/s. */
const UNITS = { 'kbit/s': 1000, 'Mbit/s': 1, 'Gbit/s': 0.001, 'kB/s': 125, 'MB/s': 0.125, 'GB/s': 0.000125 };
function unitFor(mbps) {
  if (UNITS[prefs.unit]) return prefs.unit;
  const [small, medium, large] = prefs.unit === 'bytes' ? ['kB/s', 'MB/s', 'GB/s'] : ['kbit/s', 'Mbit/s', 'Gbit/s'];
  return mbps * UNITS[large] >= 1 ? large : mbps * UNITS[medium] >= 1 || !mbps ? medium : small;
}
const inUnit = (mbps, unit) => fmt(mbps == null ? null : mbps * UNITS[unit], mbps * UNITS[unit] >= 100 ? 0 : mbps * UNITS[unit] >= 10 ? 1 : 2);
const human = (mbps) => [inUnit(mbps, unitFor(mbps)), unitFor(mbps)];
const speedText = (v) => v == null ? '–' : human(v).join(' ');
const rate = (r) => r.receivedMbps ?? r.sentMbps;
const wayOf = (r) => t(r.protocol === 'Web' ? 'webWay' : r.bidir ? 'both' : r.reverse ? 'download' : 'upload');
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
/** 100% means every second ran at the same speed. */
const stability = (values) => values.length < 2 ? null : Math.max(0, 100 - (Math.sqrt(mean(values.map((v) => (v - mean(values)) ** 2))) / (mean(values) || 1)) * 100);
/** Megabytes moved, from the per-second rates (both directions). */
function moved(r) {
  // the first interval starts at 0 unless a warm-up was left out
  let previous = r.points.length && r.points[0].t > 1.05 ? r.points[0].t - 1 : 0;
  let megabits = 0;
  for (const p of r.points) { megabits += (p.mbps + (p.downMbps ?? 0) + (p.upMbps ?? 0)) * (p.t - previous); previous = p.t; }
  const mb = megabits / 8;
  return mb >= 1000 ? `${fmt(mb / 1000, 2)} GB` : `${fmt(mb, mb >= 10 ? 0 : 1)} MB`;
}

/* ── plain-language reading ── */
function judge(r) {
  const speed = rate(r);
  if (speed == null) return null;
  const values = r.points.map((p) => p.mbps);
  const notes = [];
  let grade = ['good', 'gOk'];
  if (r.protocol === 'UDP') {
    if (r.lossPct > 1) { grade = ['bad', 'gLossy']; notes.push({ warn: true, text: t('vLoss', fmt(r.lossPct, 1)) }); } else if (r.lossPct != null) { grade = ['good', 'gClean']; notes.push({ text: t('vUdpOk') }); }
  } else {
    const steady = stability(values);
    if (steady != null) grade = steady >= 90 ? ['good', 'gGood'] : steady >= 70 ? ['warn', 'gFair'] : ['bad', 'gBad'];
    if (prefs.expected) {
      grade = speed >= prefs.expected * 0.9 ? ['good', 'gPass'] : ['bad', 'gFail'];
      notes.push({ warn: grade[0] === 'bad', text: t('vPass', Math.round((speed / prefs.expected) * 100), speedText(prefs.expected)) });
    }
    const tier = [[100, '100 Mbit/s'], [1000, '1 Gbit/s'], [2500, '2.5 Gbit/s'], [10000, '10 Gbit/s']].find(([size]) => speed <= size * 1.01);
    const link = tier && speed > tier[0] * 0.4 ? tier : null;
    if (link && !prefs.expected) notes.push(speed >= link[0] * 0.8 ? { text: t('vShare', Math.round((speed / link[0]) * 100), link[1]) } : { warn: true, text: t('vFar', link[1]) });
    if (info.windows && r.parallel === 1 && speed > 900) notes.push({ warn: true, text: t('vStreams') });
    if (info.windows && r.protocol !== 'Web' && speed > 2000) notes.push({ text: t('vCygwin') });
  }
  if (r.idleMs != null && r.loadedMs != null) {
    const bloated = r.loadedMs - r.idleMs > 100;
    if (bloated && grade[0] === 'good') grade = ['warn', 'gLag'];
    notes.push({ warn: r.loadedMs - r.idleMs > 30, text: t(bloated ? 'vBloat' : 'vLatency', fmt(r.idleMs), fmt(r.loadedMs)) });
  }
  if (r.protocol === 'Web') notes.push({ text: t('vBrowser') });
  if (r.linkMbps) notes.push({ warn: r.linkMbps <= 100, text: t(r.linkMbps <= 100 ? 'vSlowCard' : 'vCard', r.linkName, speedText(r.linkMbps)) });
  if (values.length > 3 && Math.min(...values) < mean(values) / 2) notes.push({ warn: true, text: t('vUneven') });
  else if (values.length > 3 && stability(values) >= 90) notes.push({ text: t('vSteady') });
  return { level: grade[0], grade: t(grade[1]), notes };
}
const findings = (r) => judge(r)?.notes ?? [];

/* ── charts ── */
/** series: [{points: [{x, y, label}], cls}]. Redrawn at real pixel size, with a hover read-out. */
function drawChart(chart, series, { average = null, goal = null, dots = false } = {}) {
  const width = chart.clientWidth || 600;
  const height = chart.clientHeight || 210;
  chart.setAttribute('viewBox', `0 0 ${width} ${height}`);
  chart.replaceChildren();
  const all = series.flatMap((s) => s.points);
  const maxY = Math.max(1, ...all.map((p) => p.y), goal ?? 0) * 1.12;
  const maxX = Math.max(1, ...all.map((p) => p.x));
  const minX = Math.min(maxX - 1, ...all.map((p) => p.x));
  const x = (v) => 4 + ((v - minX) / (maxX - minX)) * (width - 8);
  const y = (v) => height - 18 - (v / maxY) * (height - 36);
  const labels = [];
  for (let i = 0; i <= 3; i++) {
    const v = (maxY * i) / 3;
    chart.append(svg('line', { class: 'grid', x1: 0, x2: width, y1: y(v), y2: y(v) }));
    if (i && all.length) labels.push(svg('text', { x: 4, y: y(v) - 4 }, speedText(v)));
  }
  series.forEach((s, i) => {
    if (!s.points.length) return;
    const line = s.points.map((p) => `${x(p.x)},${y(p.y)}`).join(' ');
    if (!i) chart.append(svg('polygon', { class: 'area', points: `${x(s.points[0].x)},${y(0)} ${line} ${x(s.points.at(-1).x)},${y(0)}` }));
    chart.append(svg('polyline', { class: 'line ' + s.cls, points: line }));
    if (dots || s.points.length === 1) for (const p of s.points) chart.append(svg('circle', { class: 'dot ' + s.cls, cx: x(p.x), cy: y(p.y), r: 3.5 }));
  });
  if (average != null) chart.append(svg('line', { class: 'mean', x1: 0, x2: width, y1: y(average), y2: y(average) }));
  if (goal) chart.append(svg('line', { class: 'target', x1: 0, x2: width, y1: y(goal), y2: y(goal) }));

  chart.append(...labels);

  const tip = chart.parentElement.querySelector('.tip');
  // a soft fade under the first line
  const fade = svg('linearGradient', { id: 'fade', x1: 0, x2: 0, y1: 0, y2: 1 });
  fade.append(svg('stop', { offset: 0, class: 'f1' }), svg('stop', { offset: 1, class: 'f2' }));
  chart.prepend(add(svg('defs', {}), fade));
  const cursor = svg('line', { class: 'cursor', y1: 0, y2: height - 18, visibility: 'hidden' });
  chart.append(cursor);
  chart.onpointermove = (event) => {
    if (!all.length) return;
    const at = ((event.clientX - chart.getBoundingClientRect().left - 4) / (width - 8)) * (maxX - minX) + minX;
    const near = series.map((s) => s.points.reduce((best, p) => (!best || Math.abs(p.x - at) < Math.abs(best.x - at) ? p : best), null)).filter(Boolean);
    cursor.setAttribute('x1', x(near[0].x));
    cursor.setAttribute('x2', x(near[0].x));
    cursor.setAttribute('visibility', 'visible');
    tip.textContent = near.map((p) => `${p.label}  ${speedText(p.y)}`).join('\n');
    tip.hidden = false;
    tip.style.left = `${Math.min(x(near[0].x) + 10, width - tip.offsetWidth - 4)}px`;
  };
  chart.onpointerleave = () => { tip.hidden = true; cursor.setAttribute('visibility', 'hidden'); };
}
const perSecond = (points, key, cls) => ({ cls, points: points.map((p) => ({ x: p.t, y: p[key] ?? 0, label: `${fmt(p.t, 0)} s` })) });

/* ── gauge ── */
const angleOf = (mbps) => 150 + scalePosition(mbps) * 240;
const onArc = (angle, radius) => [220 + radius * Math.cos((angle * Math.PI) / 180), 184 + radius * Math.sin((angle * Math.PI) / 180)];
function drawDial() {
  $('ticks').replaceChildren(...[[1, '1 M'], ...SCALE_MARKS].flatMap(([mbps, label]) => {
    const a = angleOf(mbps);
    const [x1, y1] = onArc(a, 146);
    const [x2, y2] = onArc(a, 138);
    const [lx, ly] = onArc(a, 124);
    return [svg('line', { x1, y1, x2, y2 }), svg('text', { x: lx, y: ly + 4, 'text-anchor': 'middle' }, label)];
  }));
  $('dots').replaceChildren(...Array.from({ length: 61 }, (_, i) => {
    const angle = 150 + (i / 60) * 240;
    const [x1, y1] = onArc(angle, 176);
    const [x2, y2] = onArc(angle, i % 12 ? 182 : 188);
    return svg('line', { x1, y1, x2, y2 });
  }));
  $('goal').replaceChildren();
  if (prefs.expected) {
    const [x1, y1] = onArc(angleOf(prefs.expected), 150);
    const [x2, y2] = onArc(angleOf(prefs.expected), 172);
    const [lx, ly] = onArc(angleOf(prefs.expected), 190);
    $('goal').append(svg('line', { x1, y1, x2, y2 }), svg('text', { x: lx, y: ly + 4, 'text-anchor': 'middle' }, t('target')));
  }
}

function pairs(list, items) {
  list.replaceChildren(...items.map(([name, value]) => add(el('div'), el('dt', name), el('dd', value))));
}

/* ── test view ── */
function renderTest() {
  const live = state?.live ?? { points: [] };
  const running = !!state?.running;
  const mode = running ? state.mode : form.mode.value;
  const showing = mode === (state?.mode ?? mode) ? live : { points: [] };
  const points = showing.points;
  const values = points.map((p) => p.mbps);
  const done = rate(showing);
  const current = done ?? values.at(-1) ?? 0;
  const [value, unit] = human(current);
  roll($('speed'), current, (v) => (v ? human(v)[0] : '0'));
  $('unit').textContent = unit;
  const down = showing.downMbps ?? points.at(-1)?.downMbps;
  $('second').hidden = down == null;
  if (down != null) $('second').textContent = `${t('download')} ${speedText(down)}`;
  $('arc').style.strokeDasharray = `${scalePosition(current) * 1000} 1000`;
  $('arc').classList.toggle('zero', !current);
  $('bird').style.transform = `rotate(${angleOf(current)}deg)`;
  $('bird').lastElementChild.style.transform = `rotate(${-angleOf(current)}deg)`; // the crow stays upright
  $('gauge').setAttribute('aria-label', `${t('speed')}: ${value} ${unit}`);

  const measuring = running && points.length > 0 && done == null;
  const left = Math.max(0, Math.ceil(planned.duration - (points.at(-1)?.t ?? 0)));
  $('status').textContent = measuring ? (mode === 'server' ? t('receiving') : t('running', left))
    : running && mode === 'server' ? t(done != null ? 'done' : 'listening') : running ? t('connecting')
    : nextRunAt ? t('nextRun', countdown()) : done != null ? t('done') : t('ready');
  $('progress').hidden = !(running && mode === 'client');
  $('progress').value = (points.at(-1)?.t ?? 0) / planned.duration;
  const phase = done != null ? 2 : measuring ? 1 : running ? 0 : -1;
  [...$('phases').children].forEach((li, i) => {
    li.classList.toggle('active', i === phase);
    li.classList.toggle('passed', i < phase);
  });

  const started = running || points.length > 0;
  const reverse = started ? showing.reverse : form.direction.value === 'down';
  const two = started ? showing.bidir : form.direction.value === 'both';
  $('from').textContent = t('thisPc');
  $('to').textContent = mode === 'server' ? showing.peer || t('anyClient') : (started && showing.peer) || planned.host || form.host.value || t('server');
  const way = two ? 'both' : (mode === 'server' ? !reverse : reverse) ? 'down' : 'up';
  $('way').dataset.dir = way;
  document.querySelector('.instrument').dataset.way = way;
  document.querySelector('.instrument').classList.toggle('moving', running && points.length > 0 && done == null);
  // the small marks light up as far as the needle has come
  [...$('dots').children].forEach((dot, i, all) => dot.classList.toggle('lit', current > 0 && i / (all.length - 1) <= scalePosition(current)));

  // where the fastest second was
  const top = values.length ? Math.max(...values) : 0;
  const [x1, y1] = onArc(angleOf(top), 148);
  const [x2, y2] = onArc(angleOf(top), 174);
  for (const [name, v] of Object.entries({ x1, y1, x2, y2 })) $('peakMark').setAttribute(name, v);
  $('peakMark').style.display = top ? '' : 'none';

  const result = judge(showing);
  $('verdict').hidden = !result || (running && mode === 'client');
  if (result) {
    $('badge').textContent = result.grade;
    $('badge').className = 'badge ' + result.level;
    $('findings').replaceChildren(...result.notes.map((n) => el('li', n.text)));
    $('again').hidden = running || form.mode.value === 'server';
  }

  const average = done ?? (values.length ? mean(values) : null);
  const steady = stability(values);
  const items = [[t('average'), speedText(average)], [t('peak'), speedText(values.length ? Math.max(...values) : null)], [t('lowest'), speedText(values.length ? Math.min(...values) : null)],
    [t('stability'), steady == null ? '–' : `${fmt(steady, 0)}%`], [t('moved'), points.length ? moved(showing) : '–'],
    ['Ping', showing.idleMs == null ? '–' : `${fmt(showing.idleMs)} ms`], [t('latency'), showing.loadedMs == null ? '–' : `${fmt(showing.loadedMs)} ms`],
    [t('jitter'), showing.jitterMs == null ? '–' : `${fmt(showing.jitterMs, 2)} ms`]];
  if (showing.protocol === 'UDP') items.push([t('loss'), showing.lossPct == null ? '–' : `${fmt(showing.lossPct, 2)}%`]);
  else if (showing.retransmits != null) items.push([t('retr'), fmt(showing.retransmits, 0)]);
  if (done) items.push([RATING[lang].gb, gbTime(done, lang)]);
  pairs($('stats'), items);

  const both = points.some((p) => p.downMbps != null);
  drawChart($('chart'), both ? [perSecond(points, 'mbps', ''), perSecond(points, 'downMbps', 'two')] : [perSecond(points, 'mbps', '')], { average, goal: prefs.expected });
  const key = (cls, text) => add(el('span', ''), el('i', '', { className: cls }), text);
  $('legend').replaceChildren(key('', both ? t('upload') : t('speed')), ...(both ? [key('two', t('download'))] : []), key('avg', t('average')), ...(prefs.expected ? [key('two', t('target'))] : []));

  const run = $('run');
  run.textContent = t(running || nextRunAt || toolBusy ? 'stop' : form.mode.value === 'server' ? 'listen' : 'start');
  run.classList.toggle('stop', running || !!nextRunAt || toolBusy);
  run.formNoValidate = running || !!nextRunAt || toolBusy; // Stop must work whatever the fields hold
}

/* ── history ── */
const filtered = () => data.history.filter((r) => !$('filter').value || r.peer === $('filter').value);

function renderHistory() {
  const peers = [...new Set(data.history.map((r) => r.peer))];
  const wanted = $('filter').value;
  $('filter').replaceChildren(el('option', t('all'), { value: '' }), ...peers.map((p) => el('option', p, { value: p })));
  $('filter').value = peers.includes(wanted) ? wanted : '';
  const list = filtered();
  $('empty').hidden = data.history.length > 0;
  $('filled').hidden = !data.history.length;
  if (!data.history.length) return;

  const speeds = list.map(rate).filter((v) => v != null);
  pairs($('summary'), [[t('tests'), String(list.length)], [t('latest'), speedText(speeds[0])], [t('best'), speedText(speeds.length ? Math.max(...speeds) : null)], [t('average'), speedText(speeds.length ? mean(speeds) : null)]]);

  $('rows').replaceChildren(...list.map((r) => {
    const when = new Date(r.time).toLocaleString(lang, { dateStyle: 'short', timeStyle: 'short' });
    const box = el('input', '', { type: 'checkbox', checked: picked.includes(r.id), ariaLabel: `${t('select')} ${when}` });
    box.onchange = () => {
      picked = box.checked ? [...picked, r.id].slice(-2) : picked.filter((id) => id !== r.id);
      renderHistory();
      $('rows').querySelector(`[data-id="${r.id}"] input`)?.focus();
    };
    const more = el('button', t('details'), { type: 'button', ariaLabel: `${t('details')} ${when}` });
    more.onclick = () => { openId = openId === r.id ? '' : r.id; renderHistory(); };
    const other = r.downMbps ?? r.upMbps;
    const speed = other == null ? speedText(rate(r)) : `${speedText(rate(r))} / ${speedText(other)}`;
    const row = el('tr', '', { className: r.id === openId ? 'open' : '' });
    row.dataset.id = r.id;
    row.onclick = (e) => { if (!e.target.closest('input, button')) more.onclick(); };
    row.append(...[box, when, r.peer, `${r.protocol}, ${wayOf(r)}`, speed, more].map((content, i) => add(el('td', '', { className: i === 4 ? 'num' : '' }), content)));
    return row;
  }));

  const compared = picked.map((id) => data.history.find((r) => r.id === id)).filter(Boolean);
  $('trendTitle').textContent = t(compared.length > 1 ? 'comparing' : compared.length ? 'chart' : 'trend');
  if (compared.length) drawChart($('compare'), compared.map((r, i) => perSecond(r.points, 'mbps', i ? 'two' : '')));
  else {
    const oldestFirst = [...list].reverse().filter((r) => rate(r) != null);
    drawChart($('compare'), [{ cls: '', points: oldestFirst.map((r, i) => ({ x: i + 1, y: rate(r), label: new Date(r.time).toLocaleString(lang) })) }], { dots: true, goal: prefs.expected });
  }
  renderDetail();
}

/** Removes only on the second press. */
function twoStep(button, label, confirmLabel, action) {
  button.textContent = label;
  let armed = 0;
  button.onclick = () => {
    if (armed) { clearTimeout(armed); armed = 0; button.textContent = label; action(); return; }
    button.textContent = confirmLabel;
    armed = setTimeout(() => { armed = 0; button.textContent = label; }, 4000);
  };
}

function renderDetail() {
  const r = data.history.find((x) => x.id === openId);
  const panel = $('detail');
  panel.hidden = !r;
  if (!r) return;
  const values = r.points.map((p) => p.mbps);
  const result = judge(r);
  const facts = [[t('kind'), `${r.protocol}, ${wayOf(r)}`], [t('streams'), r.parallel], [t('duration'), fmt(r.points.at(-1)?.t, 0)], [t('peak'), speedText(Math.max(...values))],
    [t('lowest'), speedText(Math.min(...values))], [t('stability'), stability(values) == null ? '–' : `${fmt(stability(values), 0)}%`], [t('moved'), moved(r)],
    ['Ping', r.idleMs == null ? '–' : `${fmt(r.idleMs)} ms`], [t('jitter'), r.jitterMs == null ? '–' : `${fmt(r.jitterMs, 2)} ms`],
    ...(r.protocol === 'UDP' ? [[t('loss'), `${fmt(r.lossPct, 2)}%`]] : []),
    ...(r.protocol === 'Web' ? [[t('upload'), speedText(r.upMbps)], [t('latency'), `${fmt(r.loadedMs)} ms`], [t('webDevice'), r.device]] : [])];
  const png = el('button', t('image'), { type: 'button', onclick: () => saveCard([r], 'png') });
  const pdf = el('button', 'PDF', { type: 'button', onclick: () => saveCard([r], 'pdf') });
  const del = el('button', '', { type: 'button', className: 'danger' });
  twoStep(del, t('remove'), t('confirm'), async () => { await api('history/' + r.id, 'DELETE'); openId = ''; await load(); });
  panel.replaceChildren(el('h2', r.peer), el('p', new Date(r.time).toLocaleString(lang), { className: 'hint' }), el('p', speedText(rate(r)), { className: 'big' }),
    ...(result ? [el('div', result.grade, { className: 'badge ' + result.level }), add(el('ul'), ...result.notes.map((n) => el('li', n.text)))] : []),
    add(el('dl'), ...facts.flatMap(([a, b]) => [el('dt', a), el('dd', String(b))])), add(el('div', '', { className: 'actions' }), png, pdf, del));
}

/* ── targets, presets, settings ── */
function renderTargets() {
  $('targets').replaceChildren(...data.targets.map((target) => {
    const use = el('button', target.name, { type: 'button', title: `${target.host}:${target.port}` });
    use.onclick = () => { fill({ ...target.test, host: target.host, port: target.port }); planned.host = ''; formChanged(); };
    const drop = el('button', '×', { type: 'button', ariaLabel: `${t('remove')} ${target.name}` });
    drop.onclick = async () => { await api('targets?name=' + encodeURIComponent(target.name), 'DELETE'); await load(); };
    return add(el('span', '', { className: 'chip' }), use, drop);
  }));
}

function renderPresets() {
  $('presets').replaceChildren(...Object.entries(PRESETS).map(([key, preset]) => {
    const button = add(el('button', '', { type: 'button' }), el('b', t(key)), el('small', t(key + 'D')));
    button.dataset.preset = key;
    button.onclick = () => { fill({ ...BASE, ...preset }); formChanged(); };
    return button;
  }));
  markPreset();
}

function markPreset() {
  for (const button of $('presets').children) {
    const want = { ...BASE, ...PRESETS[button.dataset.preset] };
    button.setAttribute('aria-pressed', String(Object.entries(want).every(([k, v]) => String(form.elements[k].value) === String(v))));
  }
}

/** The form's values under the field names, for saving and restoring. */
const snapshot = () => Object.fromEntries([...Object.keys(BASE), 'host', 'port'].map((k) => [k, form.elements[k].value]));
function fill(values) {
  for (const [k, v] of Object.entries(values ?? {})) if (form.elements[k] && v != null) form.elements[k].value = v;
}

function renderAbout() {
  const facts = [[t('version'), info.app], [t('engine'), info.version ? `${info.version} (${info.iperf})` : '–'], [t('dataFolder'), info.data], [t('madeBy'), 'badnite.tech']];
  $('about').replaceChildren(...facts.flatMap(([name, value]) => [el('dt', name), el('dd', value)]));
  $('addresses').replaceChildren(...info.addresses.map((address, i) => {
    const button = add(el('button', '', { type: 'button' }), el('span', address), el('small', i ? '' : t('mainLan')));
    button.onclick = () => copy(address, button.lastChild);
    return button;
  }));
  $('firewall').hidden = !info.windows;
  twoStep($('clear'), t('clear'), t('clearConfirm'), async () => { await api('history', 'DELETE'); picked = []; openId = ''; await load(); });
}

async function copy(text, label) {
  try { await navigator.clipboard.writeText(text); } catch { return; }
  label.dataset.before ??= label.textContent;
  label.textContent = t('copied');
  clearTimeout(label.timer);
  label.timer = setTimeout(() => { label.textContent = label.dataset.before; delete label.dataset.before; }, 1200);
}

function renderThemes() {
  $('themes').replaceChildren(...THEMES.map(([value, name, a, b]) => {
    const input = el('input', '', { type: 'radio', name: 'theme', value, checked: prefs.theme === value });
    input.onchange = () => { prefs.theme = value; applyTheme(); saveSettings(); };
    const swatch = el('i', '', { className: 'swatch' });
    swatch.style.setProperty('--a', a);
    swatch.style.setProperty('--b', b);
    return add(el('label'), input, add(el('span'), swatch, t(name)));
  }));
}

let topic = 0;
function renderGuide() {
  const [title, intro, items] = GUIDE[lang][topic];
  $('topics').replaceChildren(...GUIDE[lang].map(([name], i) => {
    const button = el('button', name, { type: 'button', onclick: () => { topic = i; renderGuide(); $('topics').children[i].firstChild.focus(); } });
    if (i === topic) button.setAttribute('aria-current', 'true');
    return add(el('li'), button);
  }));
  // The first topic is a sequence of steps, the others are plain lists.
  const list = el(topic ? 'ul' : 'ol');
  list.append(...(items ?? []).map((item) => el('li', item)));
  // The drawing repeats the text, so screen readers skip it.
  $('guide').replaceChildren(el('h2', title), ...(intro ? [el('p', intro)] : []), guideFigure(topic, lang), list);
}

function applyTheme() {
  const system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = prefs.theme || system;
}

const saveSettings = () => api('settings', 'POST', { ...prefs, lang, last: prefs.remember ? snapshot() : null }).catch(() => {});

function engineProblem() {
  if (!info.iperf || !info.version) return t('missing');
  const [, major, minor] = (info.version.match(/^(\d+)\.(\d+)/) ?? [0, 0, 0]).map(Number);
  return major < 3 || (major === 3 && minor < 17) ? t('old') + info.version : '';
}

/** Turns iperf3's wording into advice, keeping the original underneath. */
function explain(message) {
  // short codes from our own API
  if (message === 'iperf3-missing') return [t('missing'), ''];
  if (message === 'busy') return [t('eBusy'), ''];
  if (/^(mode|host|port|ports|direction|duration|parallel|bandwidth|omit|window|dscp)$/.test(message)) return [t('invalid') + message, ''];
  const known = [[/server is busy/i, 'eBusy'], [/refused/i, 'eRefused'], [/address already in use|unable to start listener/i, 'ePort'],
    [/timed out|no route|unreachable/i, 'eTimeout'], [/name or service|resolve|name does not|non-recoverable/i, 'eName']].find(([pattern]) => pattern.test(message));
  return known ? [t(known[1]), message] : [message, ''];
}

function notify(message = '', detail = '', good = false) {
  problem = message;
  $('noticeText').textContent = message || engineProblem();
  $('noticeDetail').textContent = detail;
  $('notice').classList.toggle('good', good);
  $('notice').hidden = !$('noticeText').textContent;
}

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t(n.dataset.t); });
  document.querySelectorAll('[data-t-label]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.tLabel)));
  document.querySelectorAll('[data-t-placeholder]').forEach((n) => { n.placeholder = t(n.dataset.tPlaceholder); });
  renderPresets();
  renderThemes();
  renderAbout();
  renderGuide();
  renderTargets();
  if (typeof renderSteps === 'function') renderSteps();
  if (typeof renderWeb === 'function') renderWeb();
  if (typeof renderAdapters === 'function') renderAdapters();
  drawDial();
  renderTest();
  renderHistory();
}

async function load() {
  data = await api('data');
  picked = picked.filter((id) => data.history.some((r) => r.id === id));
  renderHistory();
  renderTargets();
}

const request = () => ({ mode: form.mode.value, host: form.host.value.trim(), port: +(form.mode.value === 'server' ? $('serverPort').value : form.port.value), udp: form.protocol.value === 'UDP',
  direction: form.direction.value, dscp: form.mode.value === 'server' ? '' : form.dscp.value, ports: +$('serverPorts').value || 1, duration: +form.duration.value, parallel: +form.parallel.value, bandwidthMbps: +form.bandwidth.value, omitSeconds: +form.omit.value, windowKb: +form.window.value });

async function renderCommand() {
  $('cli').textContent = await api('command', 'POST', { ...request(), host: form.host.value.trim() || 'SERVER' }).then((r) => r.command).catch((e) => t('invalid') + e.message);
}

/* ── exports ── */
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const exported = () => picked.length ? data.history.filter((r) => picked.includes(r.id)) : filtered();
const columnUnit = () => UNITS[prefs.unit] ? prefs.unit : prefs.unit === 'bytes' ? 'MB/s' : 'Mbit/s';
const columns = () => [t('time'), t('host'), t('protocol'), t('direction'), t('streams'), columnUnit(), `${t('download')} ${columnUnit()}`, `${t('upload')} ${columnUnit()}`, `${t('jitter')} ms`, `${t('loss')} %`, t('retr'), `${t('latency')} ms`, `${t('card')} Mbit/s`];
const cells = (r) => [new Date(r.time).toLocaleString(lang), r.peer, r.protocol, wayOf(r), r.parallel,
  inUnit(rate(r), columnUnit()), inUnit(r.downMbps, columnUnit()), inUnit(r.upMbps, columnUnit()), fmt(r.jitterMs, 3), fmt(r.lossPct, 2), fmt(r.retransmits, 0), fmt(r.loadedMs), fmt(r.linkMbps, 0)];

async function save(kind, content) {
  const { path } = await api('export', 'POST', { kind, content });
  notify(t('saved') + path, '', true);
}

function createReport() {
  if (!exported().length) return;
  const rows = exported().map((r) => '<tr>' + cells(r).map((v) => `<td>${escapeHtml(v)}</td>`).join('') + '</tr>').join('');
  save('html', `<!doctype html><meta charset="utf-8"><title>Crowflight</title>
<style>body{font:14px -apple-system,BlinkMacSystemFont,Inter,'Segoe UI Variable Text','Segoe UI',system-ui,sans-serif;margin:40px;color:#1d1d1f}h1{font-size:28px;letter-spacing:-.02em}table{border-collapse:collapse}th{font-size:12px;color:#626267}td,th{border-bottom:1px solid #dedee3;padding:6px 12px;text-align:left}footer{margin-top:24px;color:#666}</style>
${brandHeading()}<table><tr>${columns().map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>${rows}</table><footer>Crowflight · badnite.tech</footer>`);
}

function createCsv() {
  if (!exported().length) return;
  // A leading = + - @ would run as a formula in a spreadsheet.
  const cell = (v) => `"${String(v).replace(/^[\t\r ]*[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
  save('csv', [columns(), ...exported().map(cells)].map((row) => row.map(cell).join(',')).join('\r\n'));
}

/* ── running ── */
const countdown = () => {
  const seconds = Math.max(0, Math.round((nextRunAt - Date.now()) / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};
function cancelRepeat() {
  clearTimeout(repeatTimer);
  nextRunAt = 0;
}

async function startTest() {
  if (starting) return;
  starting = true;
  cancelRepeat();
  planned = { host: form.mode.value === 'client' ? form.host.value.trim() : '', duration: +form.duration.value || 10 };
  notify();
  try {
    await api('start', 'POST', request());
    saveSettings();
  } catch (e) {
    notify(...explain(e.message));
  }
  starting = false;
  await poll();
}

async function stopTest() {
  cancelRepeat();
  cancelTool();
  await api('stop', 'POST');
  await poll();
  renderTest();
}

function showView(name) {
  notify(); // a message belongs to the page it appeared on
  document.querySelectorAll('nav [data-view]').forEach((b) => (b.dataset.view === name ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  if (name === 'tools' && !toolBusy) { $('toolHost').value = form.host.value; $('toolPort').value = form.port.value; }
  for (const view of ['test', 'tools', 'devices', 'history', 'guide', 'settings']) $('view-' + view).hidden = view !== name;
  // charts measure their box, so draw them once the page is visible
  if (name === 'test') renderTest();
  if (name === 'history') renderHistory();
  if (name === 'devices') renderWeb();
}

function formChanged() {
  const server = form.mode.value === 'server';
  if (nextRunAt && (server || !+$('repeat').value)) cancelRepeat();
  document.querySelectorAll('.client').forEach((n) => {
    n.hidden = server;
    // A hidden field with a bad value would silently block the form.
    for (const field of n.querySelectorAll('input, select')) field.disabled = server;
  });
  $('serverHelp').hidden = !server;
  document.querySelectorAll('.server-port').forEach((n) => {
    n.hidden = !server;
    n.querySelector('input').disabled = !server;
  });
  markPreset();
  renderTest();
  renderCommand();
}

form.onchange = formChanged;
form.host.oninput = () => { planned.host = ''; renderTest(); renderCommand(); };
form.onsubmit = (event) => {
  event.preventDefault();
  if (state?.running || nextRunAt || toolBusy || starting) stopTest();
  else startTest();
};
$('again').onclick = () => form.requestSubmit();
$('copy').onclick = () => copy($('cli').textContent, $('copy'));
$('addTarget').onclick = () => {
  $('naming').hidden = false;
  $('targetName').value = form.host.value.trim();
  $('targetName').focus();
};
$('confirmTarget').onclick = async () => {
  try {
    const { host, port, ...test } = snapshot();
    await api('targets', 'POST', { name: $('targetName').value.trim(), host: host.trim(), port: +port, test });
    $('naming').hidden = true;
    await load();
  } catch {
    notify(t('invalid') + t('host'));
  }
};
$('targetName').onkeydown = (e) => {
  if (e.key === 'Enter') { e.preventDefault(); $('confirmTarget').click(); }
  if (e.key === 'Escape') { e.stopPropagation(); $('naming').hidden = true; }
};
$('report').onclick = createReport;
$('csv').onclick = createCsv;
$('filter').onchange = () => { picked = []; openId = ''; renderHistory(); };
const chosen = () => (picked.length ? exported() : filtered().slice(0, 1));
for (const kind of ['png', 'pdf']) {
  $('history-' + kind).onclick = () => saveCard(chosen(), kind);
  $('live-' + kind).onclick = () => saveCard([state.live], kind);
}
$('units').onchange = () => { prefs.unit = $('units').value; translate(); saveSettings(); };
$('expected').onchange = () => { prefs.expected = +$('expected').value; translate(); saveSettings(); };
$('remember').onchange = () => { prefs.remember = $('remember').checked; saveSettings(); };
$('lang').onchange = () => { lang = prefs.lang = $('lang').value; translate(); notify(problem); saveSettings(); };
$('site').onclick = () => api('site', 'POST');
$('dismiss').onclick = () => { $('notice').hidden = true; };
document.querySelectorAll('nav [data-view]').forEach((b) => { b.onclick = () => showView(b.dataset.view); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (state?.running || nextRunAt || toolBusy || starting)) stopTest();
  const view = e.ctrlKey && { 1: 'test', 2: 'tools', 3: 'devices', 4: 'history', 5: 'guide', 6: 'settings' }[e.key];
  if (view) { e.preventDefault(); showView(view); }
});
matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme);
addEventListener('resize', () => { renderTest(); renderHistory(); });

let queue = Promise.resolve();
/** One poll at a time, so an old answer never overwrites a newer one. */
const poll = () => (queue = queue.then(pollOnce, pollOnce));

async function pollOnce() {
  const next = await api('state').catch(() => null);
  if (!next) return;
  const finished = state?.running && state.mode === 'client' && !next.running && !next.error && rate(next.live) != null;
  state = next;
  const minutes = +$('repeat').value;
  if (finished && minutes && !toolBusy) {
    nextRunAt = Date.now() + minutes * 60000;
    repeatTimer = setTimeout(startTest, minutes * 60000);
  }
  // Redraw only on change, so focus and text selection survive.
  const key = JSON.stringify(state) + (nextRunAt ? countdown() : '');
  if (key === lastKey) return;
  const changed = JSON.stringify(state) !== lastKey.slice(0, JSON.stringify(state).length);
  lastKey = key;
  if (state.error) notify(...explain(state.error));
  else if (shownError) notify();
  shownError = !!state.error;
  renderTest();
  if (changed && (rate(state.live) != null || !state.running)) await load();
}

(async () => {
  [data, info] = await Promise.all([api('data'), api('info')]);
  const saved = data.settings;
  prefs = { ...prefs, ...saved, lang: saved.lang || prefs.lang };
  if (!TEXT[prefs.lang]) prefs.lang = 'en';
  lang = $('lang').value = prefs.lang;
  $('units').value = prefs.unit;
  $('expected').value = String(prefs.expected);
  $('remember').checked = prefs.remember;
  if (prefs.remember) fill(prefs.last);
  applyTheme();
  translate();
  formChanged();
  notify();
  const tick = async () => { await poll().catch(() => {}); setTimeout(tick, 500); };
  await tick();
})();

/* Installed Windows copies update themselves; the switch is only shown there. */
async function showUpdate() {
  const u = await api('update').catch(() => null);
  if (!u) return;
  $('updateLine').hidden = !u.possible;
  $('autoUpdate').checked = u.on;
  if (u.ready && u.on) notify(t('updateReady').replace('{0}', u.ready));
}
$('autoUpdate').onchange = () => api('update', 'POST', { on: $('autoUpdate').checked }).then(showUpdate);
showUpdate();
setTimeout(showUpdate, 45000);

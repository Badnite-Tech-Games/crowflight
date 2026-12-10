/* Built-in guide. Each entry: [heading, text, optional bullet list]. */
const GUIDE = {
  en: [
    ['Your first test', 'You need two computers on the network you want to measure.', [
      'On the first computer open Crowflight, choose Server and press Start server. It shows its addresses.',
      'On the second computer choose Client, type one of those addresses and press Start test.',
      'Read the big number, then the notes under it.']],
    ['Choosing settings', '', [
      'TCP measures how much data the link really carries. Start here.',
      'UDP sends at a fixed rate and shows packet loss and jitter. Use it for voice and video links. Set the rate in Advanced (default 100 Mbit/s).',
      'Upload sends from this computer, Download sends from the server, Bidir tests both directions at once.',
      'Streams: 1 is fine up to about 1 Gbit/s. Try 4 or more on faster links, over VPN or long distances.',
      'Duration: 10 s is enough for a quick look. Use 30 to 60 for Wi-Fi or to catch drops.',
      'Omit: leaves out the first seconds of TCP slow start.']],
    ['Reading results', '', [
      'A healthy 1 Gbit/s cable link gives about 940 Mbit/s, 100 Mbit/s gives about 94.',
      'About 94 Mbit/s on a gigabit network usually means a bad cable or a port that negotiated 100 Mbit/s.',
      'Wi-Fi often reaches only half of the speed printed on the device.',
      'UDP loss above 1% hurts calls and video. Jitter above 30 ms is noticeable in calls.',
      'A big gap between peak and lowest points to interference, other traffic or an overloaded device.', 'Latency under load more than 100 ms above idle means bufferbloat. It needs the other side to answer ping.', 'On Windows, iperf3 runs through a Cygwin compatibility layer. Above a few Gbit/s it can read lower than the line really is.']],
    ['If it does not connect', '', [
      'Is the server started, and is the port the same on both sides?',
      'Allow the port (5201 by default) in the firewall, TCP and also UDP for UDP tests.',
      'iperf3 serves one client at a time. "Server is busy" means someone else is testing.']],
    ['Be careful', 'A test fills the link on purpose. Do not run long or high-rate tests on a network others depend on without telling them. Only test networks you are allowed to test.'],
  ],
  tr: [
    ['İlk test', 'Ölçmek istediğiniz ağda iki bilgisayar gerekir.', [
      'Birinci bilgisayarda Crowflight’ı açın, Server modunu seçip Server’ı başlat’a basın. IP adresleri listelenir.',
      'İkinci bilgisayarda Client modunda bu adreslerden birini girip Testi başlat’a basın.',
      'Önce throughput değerine, sonra altındaki değerlendirmelere bakın.']],
    ['Parametre seçimi', '', [
      'TCP, hattın gerçekte taşıdığı veriyi (goodput) ölçer. Buradan başlayın.',
      'UDP sabit bitrate ile gönderir; packet loss ve jitter gösterir. VoIP ve video hatları için kullanın. Limiti Gelişmiş ayarlardan verin (varsayılan 100 Mbit/s).',
      'Upload bu bilgisayardan server’a, Download server’dan buraya gönderir; Bidir iki yönü aynı anda test eder.',
      'Stream: yaklaşık 1 Gbit/s’ye kadar 1 yeterli. Yüksek hızlı, VPN veya yüksek latency’li hatlarda 4 ve üstünü deneyin.',
      'Süre: hızlı kontrol için 10 sn yeterli. Wi-Fi veya kopma takibi için 30-60 sn kullanın.',
      'Omit: TCP slow start sırasında geçen ilk saniyeleri sonuca katmaz.']],
    ['Sonuçları yorumlama', '', [
      'Sağlıklı bir 1 Gbit/s kablolu link yaklaşık 940 Mbit/s, 100 Mbit/s link yaklaşık 94 Mbit/s verir.',
      'Gigabit ağda 94 Mbit/s civarı genellikle arızalı kablo veya 100 Mbit/s’de negotiate olmuş port demektir.',
      'Wi-Fi’da gerçek throughput çoğunlukla etiketteki PHY hızının yarısı kadardır.',
      '%1 üstü UDP loss VoIP ve videoyu bozar. 30 ms üstü jitter görüşmede hissedilir.',
      'Peak ile minimum arasındaki büyük fark interference, başka trafik veya zorlanan bir cihaz işaretidir.', 'Yük altında latency boştaki değerin 100 ms üstüne çıkıyorsa bufferbloat vardır. Ölçüm için karşı tarafın ping’e yanıt vermesi gerekir.', 'Windows’ta iperf3 Cygwin katmanı üzerinden çalışır. Birkaç Gbit/s üstünde gerçek kapasitenin altında ölçebilir.']],
    ['Bağlantı sorunları', '', [
      'Server çalışıyor mu, port iki tarafta aynı mı?',
      'Firewall’da porta (varsayılan 5201) izin verin: TCP, UDP testi için ayrıca UDP.',
      'iperf3 aynı anda tek client’a hizmet verir. "Server meşgul" başka bir testin sürdüğünü gösterir.']],
    ['Uyarı', 'Test hattı kasıtlı olarak doldurur. Production ağda haber vermeden uzun veya yüksek bitrate’li test çalıştırmayın. Yalnızca yetkili olduğunuz ağları test edin.'],
  ],
};

/* One drawing per topic, in the same order. Built with app.js's svg() helper. */
const FIGURE_TEXT = {
  en: { server: 'Server', client: 'Client', first: '1. Start server', second: '2. Enter address, start', data: 'test data', tcp: 'TCP: as fast as the link allows', udp: 'UDP: fixed rate, lost packets are counted',
    up: 'Upload', down: 'Download', both: 'Both', me: 'This computer', cable1: '1 Gbit/s cable', cable100: '100 Mbit/s port', wifi: 'Wi-Fi "1200"', typical: 'What you can expect', loss: 'UDP packet loss', jitter: 'Jitter',
    fine: 'fine', noticeable: 'noticeable', poor: 'poor', q1: 'Server started?', q2: 'Same port?', q3: 'Firewall open?', q4: 'Server free?', ok: 'Test runs', shared: 'Shared network', fills: 'your test fills it', others: 'others slow down' },
  tr: { server: 'Server', client: 'Client', first: '1. Server’ı başlat', second: '2. Adresi gir, başlat', data: 'test trafiği', tcp: 'TCP: hattın izin verdiği en yüksek hız', udp: 'UDP: sabit bitrate, kaybolan paket sayılır',
    up: 'Upload', down: 'Download', both: 'Bidir', me: 'Bu bilgisayar', cable1: '1 Gbit/s kablo', cable100: '100 Mbit/s port', wifi: 'Wi-Fi "1200"', typical: 'Beklenen throughput', loss: 'UDP packet loss', jitter: 'Jitter',
    fine: 'iyi', noticeable: 'hissedilir', poor: 'kötü', q1: 'Server açık mı?', q2: 'Port aynı mı?', q3: 'Firewall açık mı?', q4: 'Server boş mu?', ok: 'Test çalışır', shared: 'Paylaşılan ağ', fills: 'test hattı doldurur', others: 'diğer trafik yavaşlar' },
};

function guideFigure(index, lang) {
  const w = FIGURE_TEXT[lang];
  const parts = [];
  const text = (x, y, value, cls = '', anchor = 'middle') => parts.push(svg('text', { x, y, class: cls, 'text-anchor': anchor }, value));
  const rect = (x, y, width, height, cls) => parts.push(svg('rect', { x, y, width, height, rx: 8, class: cls }));
  const line = (d, cls = 'wire') => parts.push(svg('path', { d, class: cls }));
  const arrow = (x1, x2, y, cls = 'flow') => {
    line(`M${x1} ${y}H${x2}`, cls);
    const back = x2 > x1 ? -10 : 10;
    line(`M${x2 + back} ${y - 6}L${x2} ${y}L${x2 + back} ${y + 6}`, cls + ' head');
  };
  const computer = (x, y, name) => {
    rect(x, y, 96, 60, 'box');
    line(`M${x + 34} ${y + 72}H${x + 62}M${x + 48} ${y + 60}V${y + 72}`);
    text(x + 48, y + 36, name, 'strong');
  };
  let height = 200;
  if (index === 0) {
    computer(40, 50, w.server);
    computer(504, 50, w.client);
    arrow(496, 146, 70);
    arrow(146, 496, 96, 'flow two');
    text(320, 58, w.data);
    text(88, 150, w.first, 'accent');
    text(552, 150, w.second, 'accent');
    height = 170;
  } else if (index === 1) {
    text(20, 24, w.tcp, 'strong', 'start');
    for (let i = 0; i < 14; i++) rect(20 + i * 28, 36, 24, 20, 'packet');
    text(20, 86, w.udp, 'strong', 'start');
    for (let i = 0; i < 14; i++) rect(20 + i * 28, 98, 24, 20, i === 5 || i === 11 ? 'lost' : i % 2 ? 'box' : 'packet');
    [[w.up, true, false], [w.down, false, true], [w.both, true, true]].forEach(([name, out, back], i) => {
      const x = 20 + i * 210;
      text(x + 90, 150, name, 'strong');
      text(x, 182, w.me, '', 'start');
      text(x + 180, 182, w.server, '', 'end');
      if (out) arrow(x + 10, x + 170, back ? 160 : 166);
      if (back) arrow(x + 170, x + 10, out ? 170 : 166, 'flow two');
    });
  } else if (index === 2) {
    text(20, 18, w.typical, 'strong', 'start');
    [[w.cable1, 940, '≈ 940 Mbit/s'], [w.wifi, 550, '≈ 400-600 Mbit/s'], [w.cable100, 94, '≈ 94 Mbit/s']].forEach(([name, value, label], i) => {
      const y = 32 + i * 30;
      text(20, y + 15, name, '', 'start');
      rect(170, y, 330, 20, 'box');
      rect(170, y, Math.max(8, (330 * value) / 1000), 20, 'packet');
      text(512, y + 15, label, '', 'start');
    });
    [[w.loss, '1%', '3%', 148], [w.jitter, '20 ms', '30 ms', 196]].forEach(([name, a, b, y]) => {
      text(20, y + 15, name, 'strong', 'start');
      rect(170, y, 150, 20, 'good');
      rect(320, y, 150, 20, 'warn');
      rect(470, y, 150, 20, 'lost');
      text(245, y + 15, w.fine, 'on');
      text(395, y + 15, w.noticeable, 'on');
      text(545, y + 15, w.poor, 'on');
      text(320, y + 34, a);
      text(470, y + 34, b);
    });
    height = 240;
  } else if (index === 3) {
    [w.q1, w.q2, w.q3, w.q4, w.ok].forEach((name, i) => {
      const x = 6 + i * 130;
      rect(x, 40, 108, 54, i === 4 ? 'good' : 'box');
      text(x + 54, 72, name, i === 4 ? 'on' : 'strong');
      if (i < 4) arrow(x + 110, x + 128, 67);
    });
    text(320, 126, 'TCP 5201  +  UDP 5201', 'accent');
    height = 140;
  } else {
    text(320, 26, w.shared, 'strong');
    rect(60, 60, 520, 34, 'box');
    rect(60, 60, 470, 34, 'warn');
    rect(530, 60, 50, 34, 'lost');
    text(295, 82, w.fills, 'on');
    text(580, 118, w.others, 'accent', 'end');
    height = 130;
  }
  const figure = svg('svg', { viewBox: `0 0 640 ${height}`, class: 'figure', 'aria-hidden': 'true' });
  figure.append(...parts);
  return figure;
}

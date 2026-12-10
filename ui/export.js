/* Result card on a canvas, saved as PNG or as a one-page PDF. Uses app.js helpers at call time. */
const FONT = '-apple-system, BlinkMacSystemFont, Inter, "Segoe UI Variable Text", "Segoe UI", Cantarell, sans-serif';
const SCALE_MARKS = [[10, '10 M'], [100, '100 M'], [1000, '1 G'], [10000, '10 G'], [100000, '100 G']];
/** Where a speed sits between 1 Mbit/s and 100 Gbit/s on a logarithmic scale, 0..1. */
const scalePosition = (mbps) => Math.min(1, Math.max(0, Math.log10(Math.max(mbps, 1)) / 5));

/** An A4 page with the Crowflight header, and the helpers to draw on it. */
function page(logo) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 3600; // room to spare, cut to the content afterwards
  const c = canvas.getContext('2d');
  const ink = '#1d1d1f';
  const muted = '#626267';
  const colors = ['#0066cc', '#9a5800'];
  const text = (value, x, y, size, color = ink, align = 'left', weight = 400) => {
    c.fillStyle = color;
    c.font = `${weight} ${size}px ${FONT}`;
    c.textAlign = align;
    c.fillText(value, x, y);
  };
  const box = (x, y, w, h, color) => { c.fillStyle = color; c.fillRect(x, y, w, h); };

  box(0, 0, 1240, canvas.height, '#ffffff');
  box(0, 0, 1240, 170, '#f5f5f7');
  // a custom logo may be wide: keep its shape
  const width = Math.min(260, (100 * logo.naturalWidth) / logo.naturalHeight || 100);
  const height = Math.min(100, (width * logo.naturalHeight) / logo.naturalWidth || 100);
  c.drawImage(logo, 70, 85 - height / 2, width, height);
  text(brand.name || 'Crowflight', 100 + width, brand.subtitle ? 85 : 101, 44, ink, 'left', 700);
  text(brand.subtitle, 100 + width, 123, 24, muted);
  text(brand.org, 1170, 77, 26, ink, 'right', 600);
  text(brand.name || brand.logo ? 'Crowflight · badnite.tech' : 'badnite.tech', 1170, 121, 22, muted, 'right');
  box(0, 170, 1240, brand.color ? 8 : 2, brand.color || '#dedee3');

  return { canvas, c, ink, muted, colors, text, box };
}

/** A note with a coloured bar, wrapped to the page width. Returns the next free y. */
function drawNote({ c, text, box, colors }, note, y) {
  c.font = `26px ${FONT}`;
  let line = '';
  const top = y;
  for (const word of note.text.split(' ')) {
    if (c.measureText(line + word).width > 1060) { text(line, 100, y, 26); y += 36; line = ''; }
    line += word + ' ';
  }
  text(line, 100, y, 26);
  box(70, top - 24, 8, y - top + 30, note.warn ? colors[1] : colors[0]);
  return y + 52;
}

function drawCard(results, logo) {
  const sheet = page(logo);
  const { canvas, c, muted, colors, text, box } = sheet;
  let y = 240;
  results.forEach((r, i) => {
    text(`${r.peer || t('server')}   ${new Date(r.time ?? Date.now()).toLocaleString(lang)}`, 70, y, 30);
    text(`${r.protocol}, ${wayOf(r)}, ${t('streams')}: ${r.parallel}`, 70, y + 40, 26, muted);
    const [value, unit] = human(rate(r));
    text(value, 70, y + 190, results.length > 1 ? 100 : 150, colors[i]);
    const width = c.measureText(value).width;
    text(unit, 90 + width, y + 190, 40, muted);
    if (r.downMbps != null) text(`${t('download')}: ${speedText(r.downMbps)}`, 1170, y + 190, 40, colors[1], 'right');
    if (r.upMbps != null) text(`${t('upload')}: ${speedText(r.upMbps)}`, 1170, y + 190, 40, colors[1], 'right');
    box(70, y + 225, 1100, 18, '#e8e8ed');
    box(70, y + 225, 1100 * scalePosition(rate(r)), 18, colors[i]);
    for (const [mbps, label] of SCALE_MARKS) {
      const x = 70 + 1100 * scalePosition(mbps);
      box(x - 1, y + 220, 2, 28, muted);
      text(label, x, y + 280, 22, muted, mbps === 100000 ? 'right' : 'center');
    }
    y += 340;
  });

  // chart: one line per test, plus the download line of a two-way test
  const lines = results.flatMap((r, i) => [
    { color: colors[i], points: r.points.map((p) => [p.t, p.mbps]) },
    ...(r.points.some((p) => (p.downMbps ?? p.upMbps) != null) ? [{ color: colors[1], points: r.points.map((p) => [p.t, p.downMbps ?? p.upMbps ?? 0]) }] : []),
  ]);
  const all = lines.flatMap((l) => l.points);
  const maxY = Math.max(1, ...all.map((p) => p[1])) * 1.12;
  const maxX = Math.max(1, ...all.map((p) => p[0]));
  const minX = Math.min(maxX - 1, ...all.map((p) => p[0]));
  const top = y + 20;
  const px = (v) => 70 + ((v - minX) / (maxX - minX)) * 1100;
  const py = (v) => top + 330 - (v / maxY) * 330;
  for (let i = 0; i <= 4; i++) {
    const v = (maxY * i) / 4;
    box(70, py(v), 1100, 1, '#dedee3');
    if (i) text(speedText(v), 74, py(v) - 6, 20, muted);
  }
  for (const line of lines) {
    c.beginPath();
    line.points.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](px(a), py(b)));
    c.strokeStyle = line.color;
    c.lineWidth = 4;
    c.stroke();
  }
  y = top + 390;

  results.forEach((r, i) => {
    const values = r.points.map((p) => p.mbps);
    const items = [[t('average'), speedText(rate(r))], [t('peak'), speedText(Math.max(...values))], [t('lowest'), speedText(Math.min(...values))]];
    if (r.protocol === 'UDP') items.push([t('jitter'), `${fmt(r.jitterMs, 3)} ms`], [t('loss'), `${fmt(r.lossPct, 2)}%`]);
    else if (r.protocol === 'Web') items.push([t('jitter'), `${fmt(r.jitterMs, 2)} ms`], [t('latency'), `${fmt(r.loadedMs)} ms`]);
    else items.push([t('retr'), fmt(r.retransmits, 0)]);
    items.forEach(([name, value], column) => {
      text(name, 70 + column * (1100 / items.length), y, 22, muted);
      text(value, 70 + column * (1100 / items.length), y + 42, 32, colors[i]);
    });
    y += 90;
  });

  y += 20;
  for (const note of findings(results[0])) y = drawNote(sheet, note, y);
  return trim(canvas, y);
}

/** At least A4, taller when the content needs it. */
function trim(canvas, bottom) {
  const out = document.createElement('canvas');
  out.width = canvas.width;
  out.height = Math.min(canvas.height, Math.max(1754, Math.ceil(bottom)));
  out.getContext('2d').drawImage(canvas, 0, 0);
  return out;
}

/** A one-page A4 PDF holding a JPEG: small enough to write by hand, no library. */
function pdfFromCanvas(canvas) {
  const jpeg = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
  // fit the picture on the A4 page, centred
  const scale = Math.min(595 / canvas.width, 842 / canvas.height);
  const w = (canvas.width * scale).toFixed(2);
  const h = (canvas.height * scale).toFixed(2);
  const draw = `q ${w} 0 0 ${h} ${((595 - w) / 2).toFixed(2)} ${(842 - h).toFixed(2)} cm /Im Do Q`;
  const objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Kids[3 0 R]/Count 1>>',
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</Im 4 0 R>>>>/Contents 5 0 R>>',
    `<</Type/XObject/Subtype/Image/Width ${canvas.width}/Height ${canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>\nstream\n${jpeg}\nendstream`,
    `<</Length ${draw.length}>>\nstream\n${draw}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((body, i) => {
    const at = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return at;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  pdf += `trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return btoa(pdf); // every character is a byte
}

async function saveCanvas(draw, kind) {
  const logo = new Image();
  logo.src = brand.logo || 'logo.svg';
  await logo.decode();
  const canvas = draw(logo);
  await save(kind, kind === 'pdf' ? pdfFromCanvas(canvas) : canvas.toDataURL('image/png').split(',')[1]);
}

async function saveCard(results, kind) {
  const list = results.filter((r) => r && rate(r) != null && r.points.length);
  if (list.length) await saveCanvas((logo) => drawCard(list, logo), kind);
}

/** rows: [{name, value, notes}] from the full check. */
const saveCheckup = (host, rows, kind) => saveCanvas((logo) => {
  const sheet = page(logo);
  const { canvas, text, box, ink, muted } = sheet;
  text(`${t('checkup')}: ${host}`, 70, 250, 40);
  text(new Date().toLocaleString(lang), 70, 292, 26, muted);
  let y = 370;
  const printed = new Set(); // the card and delay notes repeat between steps
  for (const item of rows) {
    text(item.name, 70, y, 32);
    text(item.value, 1170, y, 32, ink, 'right');
    box(70, y + 16, 1100, 1, '#dedee3');
    y += 62;
    for (const note of item.notes) {
      if (printed.has(note.text)) continue;
      printed.add(note.text);
      y = drawNote(sheet, note, y);
    }
    y += 16;
  }
  return trim(canvas, y);
}, kind);

/* What a result is good for. Shared by the app and the phone page. The limits are rules of thumb. */
const RATING = {
  en: { video: '4K video', call: 'Video calls', game: 'Online gaming', gb: '1 GB file', s: 's', min: 'min', yes: 'yes', no: 'no', grade: 'Grade', rooms: 'Places compared', since: 'since last time', save: 'Save result as picture' },
  tr: { video: '4K video', call: 'Görüntülü görüşme', game: 'Online oyun', gb: '1 GB dosya', s: 'sn', min: 'dk', yes: 'uygun', no: 'uygun değil', grade: 'Not', rooms: 'Konum karşılaştırma', since: 'öncekine göre', save: 'Sonucu resim olarak kaydet' },
};

/** r: down, up in Mbit/s; idle, jitter, loaded in ms. */
function suits(r) {
  return {
    grade: r.down >= 100 && r.loaded < 60 ? 'A' : r.down >= 50 && r.loaded < 150 ? 'B' : r.down >= 20 ? 'C' : 'D',
    uses: { video: r.down >= 25, call: r.down >= 4 && r.up >= 4 && r.loaded < 150, game: r.idle < 40 && r.loaded < 100 && r.jitter < 10 },
  };
}

function gbTime(mbps, lang) {
  if (!(mbps > 0)) return '–';
  const seconds = 8000 / mbps;
  const [value, unit] = seconds < 90 ? [seconds, RATING[lang].s] : [seconds / 60, RATING[lang].min];
  return `${value.toLocaleString(lang, { maximumFractionDigits: value < 10 ? 1 : 0 })} ${unit}`;
}

/** The grade circle and one chip per use. */
function ratingCard(r, lang) {
  const text = RATING[lang];
  const { grade, uses } = suits(r);
  const node = (tag, className, content = '') => Object.assign(document.createElement(tag), { className, textContent: content });
  const card = node('div', 'rating');
  const badge = node('b', 'grade ' + grade, grade);
  badge.title = text.grade;
  const chips = node('ul', 'uses');
  for (const [key, ok] of Object.entries(uses)) {
    const chip = node('li', ok ? 'ok' : 'no', `${ok ? '✓' : '✕'} ${text[key]}`);
    chip.setAttribute('aria-label', `${text[key]}: ${ok ? text.yes : text.no}`);
    chips.append(chip);
  }
  chips.append(node('li', '', `${text.gb}: ${gbTime(r.down, lang)}`));
  card.append(badge, chips);
  return card;
}

/** Counts a number up or down to its new value instead of jumping. */
function roll(node, to, text) {
  const from = node.rolled ?? 0;
  node.rolled = to;
  cancelAnimationFrame(node.frame);
  if (from === to || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { node.textContent = text(to); return; }
  const begin = performance.now();
  const step = (now) => {
    const k = Math.max(0, Math.min(1, (now - begin) / 450));
    node.textContent = text(from + (to - from) * (1 - (1 - k) ** 3));
    if (k < 1) node.frame = requestAnimationFrame(step);
  };
  node.frame = requestAnimationFrame(step);
}

console.assert(suits({ down: 68, up: 64, idle: 8, jitter: 1, loaded: 187 }).grade === 'C', 'rating');

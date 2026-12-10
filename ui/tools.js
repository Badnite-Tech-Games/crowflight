/* Tools page: full check, highest clean UDP rate, path MTU. Uses app.js and export.js globals. */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const CHECKS = [
  { key: 'upload', run: { duration: 10, parallel: 4, omitSeconds: 1 } },
  { key: 'download', run: { duration: 10, parallel: 4, omitSeconds: 1, direction: 'down' } },
  { key: 'qVoice', run: { duration: 10, udp: true, bandwidthMbps: 10 } },
  { key: 'mtu' },
];
let checked = []; // one entry per finished step: {value, level, notes, speed?}
let activeStep = -1;
let checkedHost = ''; // the report names the host that was measured, not what the field holds now
let cancelled = false;

let aborter; // ends a request that is still working on the server side

function cancelTool() {
  if (!toolBusy) return;
  cancelled = true;
  aborter?.abort();
}

async function pathMtu(base) {
  aborter = new AbortController();
  try {
    return (await api('mtu', 'POST', base, aborter.signal)).mtu;
  } catch (e) {
    throw e.name === 'AbortError' ? new Error('cancelled') : e;
  }
}

function target() {
  const host = $('toolHost').value.trim();
  if (!host) { notify(t('needHost')); $('toolHost').focus(); return null; }
  return { mode: 'client', host, port: +$('toolPort').value || 5201 };
}

/** Starts one test and waits for it to finish. */
async function runOne(request) {
  if (cancelled) throw new Error('cancelled');
  planned = { host: request.host, duration: request.duration };
  await api('start', 'POST', request);
  for (;;) {
    await sleep(400);
    if (cancelled) { await api('stop', 'POST'); throw new Error('cancelled'); }
    const next = await api('state');
    if (next.running) continue;
    if (next.error || rate(next.live) == null) throw new Error(next.error || 'cancelled');
    await sleep(700); // the server needs a moment before the next test
    return next.live;
  }
}

/** Runs one tool at a time and turns failures into a message. */
async function tool(work) {
  if (toolBusy || state?.running) { notify(t('eBusy')); return; }
  cancelRepeat();
  toolBusy = true;
  cancelled = false;
  notify();
  document.querySelectorAll('.tools .primary, #toolForm input').forEach((n) => { n.disabled = true; });
  $('toolStop').hidden = false;
  try {
    await work();
  } catch (e) {
    if (e.message === 'cancelled') notify(t('cancelled'), '', true);
    else notify(...explain(e.message));
  }
  toolBusy = false;
  $('toolStop').hidden = true;
  activeStep = -1;
  document.querySelectorAll('.tools .primary, #toolForm input').forEach((n) => { n.disabled = false; });
  renderSteps();
  await poll();
  await load();
}

const row = (name, value, level = '') => add(el('li', '', { className: level }), el('span', name), el('b', value));

function renderSteps() {
  $('steps').replaceChildren(...CHECKS.map((check, i) => row(t(check.key), checked[i]?.value ?? '', i === activeStep ? 'active' : checked[i]?.level)));
  for (const kind of ['png', 'pdf']) $('checkup-' + kind).hidden = toolBusy || checked.length < CHECKS.length;
}

function mtuText(mtu) {
  if (!mtu) return { value: '–', level: 'warn', text: t('mtuNone') };
  const key = mtu > 1500 ? 'mtuJumbo' : mtu >= 1500 ? 'mtuStandard' : 'mtuSmall';
  return { value: `${mtu} B`, level: mtu >= 1500 ? 'good' : 'warn', text: t(key, mtu) };
}

$('checkup').onclick = () => tool(async () => {
  const base = target();
  if (!base) return;
  checked = [];
  checkedHost = base.host;
  for (const [i, check] of CHECKS.entries()) {
    activeStep = i;
    renderSteps();
    if (check.run) {
      const result = await runOne({ ...base, ...check.run });
      const verdict = judge(result);
      const extra = result.protocol === 'UDP' ? `${fmt(result.lossPct, 2)}% ${t('loss').toLowerCase()}` : speedText(rate(result));
      checked.push({ value: `${extra}, ${verdict.grade}`, level: verdict.level, notes: verdict.notes });
    } else {
      const answer = mtuText(await pathMtu(base));
      checked.push({ value: answer.value, level: answer.level, notes: [{ text: answer.text, warn: answer.level !== 'good' }] });
    }
  }
});

$('mtu').onclick = () => tool(async () => {
  const base = target();
  if (!base) return;
  $('mtuResult').textContent = '…';
  try {
    $('mtuResult').textContent = mtuText(await pathMtu(base)).text;
  } finally {
    if ($('mtuResult').textContent === '…') $('mtuResult').textContent = '';
  }
});

/** Binary search for the highest rate that passes, to about 5%. */
async function highestRate(ceiling, passes) {
  if (await passes(ceiling)) return ceiling;
  let low = 0;
  let high = ceiling;
  while (high - low > Math.max(1, high * 0.05)) {
    const middle = Math.round((low + high) / 2);
    if (await passes(middle)) low = middle;
    else high = middle;
  }
  return low;
}

$('finder').onclick = () => tool(async () => {
  const base = target();
  if (!base) return;
  $('tries').replaceChildren();
  $('found').textContent = '';
  const best = await highestRate(Math.max(1, Math.round(+$('ceiling').value) || 1000), async (mbps) => {
    const result = await runOne({ ...base, udp: true, bandwidthMbps: mbps, duration: 4, keep: false });
    // A sender that cannot reach the rate has not proven that the line carries it.
    const ok = result.lossPct != null && result.lossPct <= 1 && rate(result) >= mbps * 0.9;
    $('tries').append(row(speedText(mbps), `${fmt(result.lossPct, 2)}%`, ok ? 'good' : 'bad'));
    return ok;
  });
  $('found').textContent = best ? t('found', speedText(best)) : t('foundNone');
});

$('toolStop').onclick = stopTest;
$('toolForm').onsubmit = (event) => event.preventDefault();
for (const kind of ['png', 'pdf']) $('checkup-' + kind).onclick = () => saveCheckup(checkedHost, CHECKS.map((c, i) => ({ name: t(c.key), ...checked[i] })), kind);
renderSteps();

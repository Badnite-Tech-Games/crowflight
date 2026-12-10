/* The "Browser test" page: shows the link and QR code, and lists results as devices send them. */
let web = { running: false, links: [], count: 0 };
let chosenLink = 0;
let watching = false; // a device is testing right now
let finished = false; // a result arrived while this page was open

const ARC = 'M25.4 150A100 100 0 1 1 198.6 150';

/** A small dial: the same logarithmic scale as the big one. */
function dial(mbps, caption) {
  const [value, unit] = human(mbps);
  const node = svg('svg', { class: 'dial', viewBox: '0 0 224 180', role: 'img', 'aria-label': `${caption}: ${value} ${unit}` });
  const fill = svg('path', { class: 'fill', d: ARC, pathLength: 1000 });
  fill.style.strokeDasharray = `${scalePosition(mbps) * 1000} 1000`;
  node.append(svg('path', { class: 'track', d: ARC, pathLength: 1000 }), fill,
    svg('text', { class: 'value', x: 112, y: 106 }, value), svg('text', { x: 112, y: 128 }, unit), svg('text', { class: 'caption', x: 112, y: 168 }, caption));
  return node;
}

/** One device: dial, the wire to this computer, both directions and the chart. */
function deviceCard(d) {
  const way = d.phase === 'up' ? 'up' : 'down';
  const tile = (name, value, cls) => add(el('div', '', { className: cls }), el('dt', name), el('dd', value));
  const wire = el('span', '', { className: 'wire' });
  wire.dataset.dir = way === 'up' ? 'up' : 'down';
  const last = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null);
  const card = add(el('article', '', { className: 'now' + (d.phase === 'done' ? '' : ' moving') }),
    dial(d.mbps, d.phase === 'done' ? t('done') : d.phase === 'down' ? 'Download' : d.phase === 'up' ? 'Upload' : 'Ping'),
    add(el('div', '', { className: 'side' }),
      // download runs from this computer to the device, upload the other way
      add(el('p', '', { className: 'route' }), el('b', t('thisPc')), wire, add(el('span'), el('b', d.peer), el('small', d.device))),
      add(el('dl', '', { className: 'tiles' }), tile('Download', speedText(d.downMbps ?? last(d.down)), 'down'), tile('Upload', speedText(d.upMbps ?? last(d.up)), 'up'),
        ...(d.phase === 'done' ? [tile('Ping', `${fmt(d.idleMs)} ms`, ''), tile(t('latency'), `${fmt(d.loadedMs)} ms`, '')] : [])),
      ...(d.phase === 'done' ? [ratingCard({ down: d.downMbps, up: d.upMbps, idle: d.idleMs, jitter: d.jitterMs, loaded: d.loadedMs }, lang)] : []),
      add(el('div', '', { className: 'canvas' }), svg('svg', { class: 'chart', role: 'img', 'aria-label': t('chart') }), el('div', '', { className: 'tip', hidden: true }))));
  card.dataset.way = way;
  return card;
}

/** The devices testing right now; afterwards the result that has just arrived stays on show. */
function renderNow() {
  let list = web.live ?? [];
  const r = data.history.find((x) => x.protocol === 'Web');
  if (!list.length && finished && r) {
    list = [{ peer: r.peer, device: r.device, phase: 'done', mbps: rate(r), downMbps: rate(r), upMbps: r.upMbps, idleMs: r.idleMs, jitterMs: r.jitterMs, loadedMs: r.loadedMs,
      down: r.points.map((p) => p.mbps), up: r.points.map((p) => p.upMbps ?? 0) }];
  }
  $('webNow').replaceChildren(...list.map(deviceCard));
  // charts measure their box, so draw once the cards are on the page
  list.forEach((d, i) => {
    const series = (values, cls) => ({ cls, points: values.map((v, s) => ({ x: s + 1, y: v, label: `${s + 1} s` })) });
    drawChart($('webNow').children[i].querySelector('.chart'), [series(d.down, ''), series(d.up, 'two')]);
  });
}

/** The newest result of every place, fastest first, with the change since the one before it. */
function renderRooms() {
  const places = new Map();
  for (const r of data.history) {
    if (r.protocol !== 'Web') continue;
    const seen = places.get(r.peer);
    if (!seen) places.set(r.peer, { now: r });
    else seen.before ??= r;
  }
  const list = [...places.values()].sort((a, b) => rate(b.now) - rate(a.now)).slice(0, 12);
  const top = Math.max(1, ...list.flatMap(({ now }) => [rate(now), now.upMbps ?? 0]));
  $('rooms').hidden = !list.length;
  $('roomsTitle').textContent = RATING[lang].rooms;
  $('roomList').replaceChildren(...list.map(({ now, before }) => {
    const bar = (name, value, cls) => {
      const fill = el('i', '');
      fill.style.width = `${((value ?? 0) / top) * 100}%`;
      return add(el('p', '', { className: cls }), el('span', name), add(el('span', '', { className: 'bar' }), fill), el('b', speedText(value)));
    };
    const { grade } = suits({ down: rate(now), up: now.upMbps, idle: now.idleMs, jitter: now.jitterMs, loaded: now.loadedMs });
    const head = add(el('div', ''), el('b', grade, { className: 'grade ' + grade }), el('strong', now.peer), el('small', `${t('latency')}: ${fmt(now.loadedMs)} ms`));
    if (before && rate(before) > 0) {
      const change = ((rate(now) - rate(before)) / rate(before)) * 100;
      const delay = now.loadedMs - before.loadedMs;
      const signed = (v) => (v > 0 ? '+' : '') + fmt(v, 0);
      head.append(el('small', `${RATING[lang].since}: Download ${signed(change)}%, ${signed(delay)} ms`, { className: change < -10 || delay > 20 ? 'worse' : change > 10 || delay < -20 ? 'better' : '' }));
    }
    return add(el('li', ''), head, add(el('div', ''), bar('Download', rate(now), 'down'), bar('Upload', now.upMbps, 'up')));
  }));
}

function drawQr(rows) {
  $('qr').setAttribute('viewBox', `0 0 ${rows.length} ${rows.length}`);
  const path = rows.flatMap((row, y) => [...row].map((on, x) => (on === '1' ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  $('qr').replaceChildren(svg('path', { d: path }));
}

function renderWeb() {
  $('webRun').textContent = t(web.running ? 'stop' : 'webStart');
  $('webRun').classList.toggle('stop', web.running);
  $('webPort').disabled = web.running;
  $('webLive').hidden = !web.running;
  $('webOff').hidden = web.running;
  const link = web.links[chosenLink] ?? web.links[0];
  if (link) drawQr(link.qr);
  $('webLinks').replaceChildren(...web.links.map((item, i) => {
    const button = add(el('button', '', { type: 'button' }), el('span', item.url), el('small', ''));
    button.setAttribute('aria-pressed', String(item === link));
    button.onclick = () => { chosenLink = i; renderWeb(); copy(item.url, $('webLinks').children[i].lastChild); };
    return button;
  }));
  $('webFirewall').hidden = !info.windows;
  renderRooms();
  const recent = data.history.filter((r) => r.protocol === 'Web').slice(0, 10);
  $('webRows').replaceChildren(...recent.map((r) => {
    const result = judge(r);
    return add(el('tr'), ...[new Date(r.time).toLocaleTimeString(lang), r.peer, r.device, speedText(rate(r)), speedText(r.upMbps), `${fmt(r.idleMs)} ms`, `${fmt(r.jitterMs, 2)} ms`, `${fmt(r.loadedMs)} ms`, result.grade].map((v) => el('td', v)));
  }));
}

async function refreshWeb() {
  const next = await api('web').catch(() => null);
  if (!next) return;
  const arrived = next.count !== web.count;
  const changed = arrived || next.running !== web.running || next.links.length !== web.links.length;
  web = next;
  if (arrived) { await load(); finished = true; }
  if (changed) renderWeb(); // redraw only on change, so focus survives
  const testing = (web.live ?? []).length > 0;
  // bring the page forward when a test begins, unless this computer is busy with its own
  if (testing && !watching && $('view-devices').hidden && !state?.running && !toolBusy) showView('devices');
  if (testing || watching || arrived) renderNow();
  watching = testing;
}

$('webForm').onsubmit = async (event) => {
  event.preventDefault();
  notify();
  try {
    await api('web', web.running ? 'DELETE' : 'POST', web.running ? undefined : { port: +$('webPort').value });
  } catch (e) {
    notify(...explain(e.message));
  }
  await refreshWeb();
};

addEventListener('resize', () => { if (finished || watching) renderNow(); }); // charts are drawn to their box

(async function tick(first) {
  // once at the start too: the server may already be on after a reload
  if (first || web.running || !$('view-devices').hidden) await refreshWeb();
  setTimeout(tick, web.running ? 700 : 2000);
})(true);

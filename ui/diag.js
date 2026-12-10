/* Tools that need no server on the other side: ping, ports, DNS, route, own network cards. */
let adapters = [];

/** One cancellable request about the host in the Tools field, shown in the card's list. */
const diagnose = (button, name, show) => {
  $(button).onclick = () => tool(async () => {
    const base = target();
    if (!base) return;
    const list = $(button + 'Rows');
    list.replaceChildren(row(t('measuring'), '…'));
    aborter = new AbortController();
    try {
      list.replaceChildren(...show(await api('diag/' + name, 'POST', { host: base.host, port: base.port }, aborter.signal)));
    } catch (e) {
      list.replaceChildren();
      throw e.name === 'AbortError' ? new Error('cancelled') : e;
    }
  });
};
const ms = (v) => (v == null ? '–' : `${fmt(v)} ms`);

diagnose('ping', 'ping', (p) => [
  row(t('loss'), `${p.lost} / ${p.sent}`, p.lost ? (p.lost === p.sent ? 'bad' : 'warn') : 'good'),
  row(t('lowest'), ms(p.min)), row(t('average'), ms(p.avg)), row(t('peak'), ms(p.max)), row(t('jitter'), ms(p.jitter)),
]);
diagnose('ports', 'ports', (list) => list.map((p) => row(`TCP ${p.port}`, p.open ? `${t('open')}, ${ms(p.ms)}` : t('closed'), p.open ? 'good' : '')));
diagnose('dns', 'dns', (d) => (d.addresses.length
  ? [...d.addresses.map((a) => row(t('address'), a)), ...(d.name ? [row(t('hostName'), d.name)] : []), row(t('answerTime'), ms(d.ms))]
  : [row(t('eName'), '', 'bad')]));
diagnose('trace', 'trace', (hops) => (hops.length
  ? hops.map((h) => row(`${h.number}.  ${h.address ?? '*'}`, ms(h.ms)))
  : [row(t('traceNone'), '', 'warn')]));

function renderAdapters() {
  $('adapters').replaceChildren(...adapters.map((a) => {
    const facts = [['IPv4', a.addresses.join(', ')], [t('gateway'), a.gateways.join(', ') || '–'], ['DNS', a.dns.join(', ') || '–'], [t('card'), a.mbps ? speedText(a.mbps) : '–'], ['MAC', a.mac || '–']];
    return add(el('div'), el('h3', a.name), add(el('dl'), ...facts.flatMap(([k, v]) => [el('dt', k), el('dd', v)])));
  }));
}

async function loadAdapters() {
  adapters = await api('diag/adapters').catch(() => []);
  renderAdapters();
}
$('refreshAdapters').onclick = loadAdapters;
loadAdapters();

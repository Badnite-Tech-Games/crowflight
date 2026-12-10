/* The user's own name, logo and colour. The "made by" lines stay Crowflight's. */
let brand = { name: '', subtitle: '', org: '', color: '', logo: '' };
const BRAND_FIELDS = { brandName: 'name', brandSubtitle: 'subtitle', brandOrg: 'org', brandColor: 'color' };

/** The heading of the HTML report. */
const brandHeading = () => (brand.logo ? `<img src="${escapeHtml(brand.logo)}" alt="" style="max-height:70px">` : '')
  + `<h1${brand.color ? ` style="border-bottom:4px solid ${escapeHtml(brand.color)}"` : ''}>${escapeHtml(brand.name || 'Crowflight')}</h1>`
  + (brand.subtitle || brand.org ? `<p>${escapeHtml([brand.subtitle, brand.org].filter(Boolean).join(' · '))}</p>` : '');

function showBrand() {
  for (const [id, key] of Object.entries(BRAND_FIELDS)) $(id).value = brand[key] || (key === 'color' ? '#17548f' : '');
  $('mark').src = brand.logo || 'logo.svg';
  $('mark').classList.toggle('custom', !!brand.logo);
  $('markName').textContent = brand.name || 'Crowflight';
  $('brandPreview').hidden = !brand.logo;
  if (brand.logo) $('brandPreview').src = brand.logo;
}

async function saveBrand(change) {
  const next = { ...brand, ...change };
  try {
    await api('brand', 'POST', next);
    brand = next;
  } catch (e) {
    notify(...explain(e.message));
  }
  showBrand();
}

for (const [id, key] of Object.entries(BRAND_FIELDS)) $(id).onchange = () => saveBrand({ [key]: $(id).value.trim() });

$('brandLogo').onchange = async () => {
  const file = $('brandLogo').files[0];
  if (!file) return;
  // Redrawn as a small PNG, so whatever was picked becomes a plain picture.
  const reader = new FileReader();
  reader.readAsDataURL(file);
  await new Promise((done) => { reader.onload = done; });
  const image = new Image();
  image.src = reader.result;
  try { await image.decode(); } catch { notify(t('invalid') + t('brandLogo')); return; }
  const scale = Math.min(1, 480 / (image.naturalWidth || 480), 200 / (image.naturalHeight || 200));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round((image.naturalWidth || 200) * scale));
  canvas.height = Math.max(1, Math.round((image.naturalHeight || 200) * scale));
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  $('brandLogo').value = '';
  await saveBrand({ logo: canvas.toDataURL('image/png') });
};

$('brandReset').onclick = () => saveBrand({ name: '', subtitle: '', org: '', color: '', logo: '' });

api('brand').then((saved) => { brand = saved; showBrand(); });

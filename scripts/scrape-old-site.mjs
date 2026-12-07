// Tijdelijk: haalt de HTML en de afbeeldingen van de oude WordPress-site nicksuy.be op.
// Draait eenmalig in een GitHub Action (scrape-branch) en wordt daarna weer verwijderd.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const BASE = 'https://nicksuy.be';
const OUT = 'scrape';

const pages = [
  '/', '/webdesign/', '/realisaties/', '/contact/', '/all-in/',
  '/website-laten-maken-in-essen/', '/website-laten-maken-in-kalmthout/',
  '/cookiebeleid-eu/', '/404-2/',
];
const portfolio = `orbis-indicare riomax elst-bouwwerken l-phabet permamens stof-snit ellen-maas belgo-jobs
webro-projects koesterijs kfc-horendonk t-stofuiltje de-moekes epic-future golden-footprint succesmindset
praktijk-divers studio-anke creaclau antonissen-verhuur t-4u arboriginals jippekids praktijk-kerstens
het-snorhaartje scooterverhuur-noorderkempen stijn-suy-faunabeheer robin-theuns oh-my-dog kapsalon-younique
parochiezaal-horendonk moments-that-matter het-uiltje et-jacobs all-ure instituut-heilig-hart fritketeltje
dacf-belgium a-n-design kapsalon-myriam jef-jaspers`.split(/\s+/).filter(Boolean);
for (const slug of portfolio) pages.push(`/portfolio/${slug}/`);

const headers = { 'user-agent': 'Mozilla/5.0 (Billie Branding site-overzet)' };
const uploads = new Set();
const report = { pages: {}, files: {}, api: {} };

function collectUploads(text) {
  const re = /https?:\\?\/\\?\/(?:www\.)?(?:nicksuy\.be|cdn-nick-suy-webdesign\.b-cdn\.net)\\?\/wp-content\\?\/uploads\\?\/[^"'\s)<>,]+?\.(?:png|jpe?g|webp|gif|svg|pdf|avif|ico)/gi;
  for (const m of text.matchAll(re)) uploads.add(m[0].replace(/\\\//g, '/'));
}

async function save(path, data) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, data);
}

for (const p of pages) {
  const res = await fetch(BASE + p, { headers, redirect: 'follow' });
  const html = await res.text();
  report.pages[p] = { status: res.status, url: res.url };
  const name = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '__');
  await save(join(OUT, 'html', `${name}.html`), html);
  collectUploads(html);
}

// Uitgelichte afbeeldingen en datums van de realisaties via de REST-API (als die openstaat)
for (const type of ['portfolio', 'pages']) {
  try {
    const res = await fetch(`${BASE}/wp-json/wp/v2/${type}?per_page=100&_embed=wp:featuredmedia`, { headers });
    const text = await res.text();
    report.api[type] = res.status;
    await save(join(OUT, 'api', `${type}.json`), text);
    collectUploads(text);
  } catch (e) {
    report.api[type] = String(e);
  }
}

// Ook de origineel geüploade versie ophalen (zonder -300x200 / -scaled)
for (const u of [...uploads]) {
  const orig = u.replace(/-\d+x\d+(?=\.\w+$)/, '').replace(/-scaled(?=\.\w+$)/, '');
  uploads.add(orig);
}

for (const u of uploads) {
  const path = decodeURIComponent(new URL(u).pathname.replace(/^\/wp-content\/uploads\//, ''));
  try {
    const res = await fetch(u.replace('cdn-nick-suy-webdesign.b-cdn.net', 'nicksuy.be'), { headers });
    report.files[path] = res.status;
    if (res.ok) await save(join(OUT, 'uploads', path), Buffer.from(await res.arrayBuffer()));
  } catch (e) {
    report.files[path] = String(e);
  }
}

await save(join(OUT, 'report.json'), JSON.stringify(report, null, 2));
console.log(`Pagina's: ${pages.length}, bestanden: ${uploads.size}`);

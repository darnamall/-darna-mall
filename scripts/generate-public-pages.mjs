import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'darna-mall-216';
const ORIGIN = 'https://app.darnamall.tn';
const API_ROOT = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents';
const PRODUCT_SITEMAP = new URL('../sitemap-products.xml', import.meta.url);
const PUBLIC_SITEMAP = new URL('../sitemap-public.xml', import.meta.url);
const SITEMAP_INDEX = new URL('../sitemap.xml', import.meta.url);
const MANIFEST = new URL('../.darna-public-pages-manifest.json', import.meta.url);
const HOME_PAGE = new URL('../index.html', import.meta.url);
const ABOUT_PAGE = new URL('../about.html', import.meta.url);

export function decodeFirestoreValue(value) {
  if (!value || typeof value !== 'object') return value;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) return value.timestampValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue.values || []).map(decodeFirestoreValue);
  if ('mapValue' in value) return decodeFields(value.mapValue.fields || {});
  return undefined;
}
export function decodeFields(fields = {}) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeFirestoreValue(value)]));
}
export function slug(value, fallback = 'produit') {
  const result = String(value || '').normalize('NFKC').trim().toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 90);
  return result || fallback;
}
export function usernameSlug(value, fallback = 'vendeur') {
  const result = String(value || '').trim().replace(/^@/, '').toLowerCase().slice(0, 24);
  return /^[a-z0-9_]{3,24}$/.test(result) || /^vendeur-[a-z0-9]{1,16}$/.test(result) ? result : fallback;
}
export function chooseUniqueSlug(value, stableId, used) {
  const base = slug(value);
  let candidate = base;
  if (used.has(candidate)) {
    const suffix = String(stableId || 'item').replace(/[^a-zA-Z0-9]/g, '').slice(-7).toLowerCase() || 'item';
    candidate = base + '-' + suffix;
    let counter = 2;
    while (used.has(candidate)) candidate = base + '-' + suffix + '-' + counter++;
  }
  used.add(candidate);
  return candidate;
}
export function publicProfileUrl(username) {
  return ORIGIN + '/@' + usernameSlug(username) + '/';
}
export function publicStoreUrl(username, storeSlug) {
  return publicProfileUrl(username) + slug(storeSlug, 'boutique') + '/';
}
export function publicProductUrl(username, storeSlug, productSlug) {
  return publicStoreUrl(username, storeSlug) + slug(productSlug);
}
export function isPublicProduct(product) {
  return Boolean(product && product.available !== false && product.published !== false && product.isPublished !== false && !product.deletedAt && product.status !== 'deleted' && product.status !== 'unpublished' && String(product.name || '').trim());
}
export function contentLanguage(...values) { return values.some(value => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/u.test(String(value || ''))) ? { lang: 'ar', dir: 'rtl' } : { lang: 'fr', dir: 'ltr' }; }
const CATEGORY_LABELS = { food:{fr:'Cuisine et produits faits maison',ar:'مأكولات ومنتجات منزلية'}, craft:{fr:'Artisanat et créations',ar:'صناعات يدوية وحرفية'}, fashion:{fr:'Mode et accessoires',ar:'أزياء وإكسسوارات'}, local:{fr:'Produits locaux',ar:'منتجات محلية'}, services:{fr:'Services et événements',ar:'خدمات ومناسبات'}, traiteur:{fr:'Traiteur et cuisine',ar:'إعداد الطعام والتموين'}, couture:{fr:'Couture et retouches',ar:'خياطة وتعديلات'}, clothing:{fr:'Vêtements et accessoires',ar:'ملابس وإكسسوارات'} };
export function readableCategory(value, language='fr') { const raw=String(value||'').trim(); return CATEGORY_LABELS[raw.toLowerCase()]?.[language] || raw; }
export function formatProductPrice(product) { const value=priceOf(product); return Number.isFinite(value)&&value>0 ? value.toFixed(3)+' TND' : ''; }
export function renderStoreDirectoryLinks(stores=[]) { return stores.map(item=>'<a class="seo-store-link" href="'+htmlEscape(item.url)+'">'+htmlEscape(item.name)+(item.city?' · '+htmlEscape(item.city):'')+'</a>').join(''); }
export function updateHomeStoreLinks(html,stores) { const start='<!-- DARNA SEO STORES START -->',end='<!-- DARNA SEO STORES END -->',a=html.indexOf(start),b=html.indexOf(end); if(a<0||b<a) throw new Error('Homepage SEO store-link markers are missing'); return html.slice(0,a+start.length)+renderStoreDirectoryLinks(stores)+html.slice(b); }
export function renderAboutPage() { const body='<section class="hero"><p class="eyebrow">DARNA MALL · À PROPOS</p><h1>Le marché près de vous</h1><p class="muted">La marketplace tunisienne qui rapproche les clients des boutiques, créateurs et petits projets locaux.</p></section><section class="panel"><h2>Notre mission</h2><p>DARNA MALL permet aux entrepreneurs, artisans et vendeurs de présenter leurs boutiques et leurs produits en ligne, et aux clients de découvrir des offres locales depuis un seul espace.</p><h2>Pour les vendeurs</h2><p>Chaque vendeur peut créer sa boutique, présenter ses produits avec leurs prix, descriptions et photos, puis échanger avec ses clients.</p><h2>Pour les clients</h2><p>La découverte des boutiques et des produits est accessible publiquement. La connexion est nécessaire pour les fonctionnalités liées au compte, aux commandes et aux conversations.</p><p class="muted" lang="ar" dir="rtl">دارنا مول منصة تونسية تجمع أصحاب المشاريع والمتاجر بالحرفاء، وتتيح اكتشاف المنتجات والمتاجر المحلية من مكان واحد.</p></section>'; return shell({title:'À propos de DARNA MALL | Marketplace tunisienne',description:'Découvrez DARNA MALL, la marketplace tunisienne qui rapproche les clients des boutiques, créateurs et petits projets locaux.',url:ORIGIN+'/about.html',jsonLd:{'@context':'https://schema.org','@type':'AboutPage',name:'À propos de DARNA MALL',url:ORIGIN+'/about.html'},body}); }
export function htmlEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
export function xmlEscape(value) {
  return String(value ?? '').replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]);
}
function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}
function dateValue(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}
function lastModified(...values) {
  for (const value of values) { const date = dateValue(value); if (date) return date; }
  return '';
}
function priceOf(product) {
  const regular = Number(product.price || 0), discount = Number(product.discountPrice || 0);
  return discount > 0 && regular > 0 && discount < regular ? discount : regular;
}
function imagesOf(product) {
  return [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
    .filter(value => typeof value === 'string' && value.startsWith('https://res.cloudinary.com/')))];
}
function shell({ title, description, url, image, type = 'website', jsonLd, body, lang = 'fr', dir = 'ltr' }) {
  const t = htmlEscape(title), d = htmlEscape(description), u = htmlEscape(url), img = htmlEscape(image || ORIGIN + '/Logodanrnamall.webp');
  return '<!doctype html>\n<html lang="' + htmlEscape(lang) + '" dir="' + htmlEscape(dir) + '">\n<head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#123d32"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
    '<title>' + t + '</title><meta name="description" content="' + d + '"><link rel="canonical" href="' + u + '"><link rel="alternate" hreflang="x-default" href="' + u + '">\n' +
    '<meta property="og:type" content="' + htmlEscape(type) + '"><meta property="og:site_name" content="DARNA MALL"><meta property="og:title" content="' + t + '"><meta property="og:description" content="' + d + '"><meta property="og:url" content="' + u + '"><meta property="og:image" content="' + img + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + t + '"><meta name="twitter:description" content="' + d + '"><meta name="twitter:image" content="' + img + '"><script type="application/ld+json">' + safeJson(jsonLd) + '</script>\n' +
    '<style>:root{color-scheme:dark;--bg:#071b17;--panel:#102b24;--gold:#d8b66a;--muted:#c1cec7;--white:#f7f8f4}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -15%,#1b4a3b 0,transparent 55%),var(--bg);color:var(--white);font:16px/1.7 system-ui,Arial,sans-serif}.wrap{width:min(980px,calc(100% - 32px));margin:auto}.top{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid #ffffff20}.brand{color:var(--gold);font-weight:900;letter-spacing:.12em;text-decoration:none}.brand img{width:38px;height:38px;object-fit:contain;vertical-align:middle;margin-right:10px}.eyebrow{color:var(--gold);letter-spacing:.15em;text-transform:uppercase;font-size:.75rem;font-weight:800}.panel{margin:24px 0;padding:clamp(20px,4vw,34px);background:linear-gradient(145deg,#12362b,#0d251f);border:1px solid #d8b66a44;border-radius:22px}.hero{text-align:center;padding:34px 0 12px}.hero h1{font-size:clamp(2rem,6vw,3.5rem);line-height:1.15;margin:10px 0;color:var(--gold)}.muted{color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}.item{display:block;padding:14px;border-radius:15px;background:#ffffff0b;border:1px solid #ffffff18;color:inherit;text-decoration:none}.item img{width:100%;height:180px;object-fit:cover;border-radius:10px;background:#0b211b}.item strong{display:block;color:var(--gold);margin:8px 0 3px}.item small{color:var(--muted)}.product-image{display:block;width:min(100%,620px);max-height:520px;object-fit:contain;margin:22px auto;border-radius:16px;background:#0b211b}.price{font-size:1.5rem;font-weight:900;color:var(--gold)}.button{display:inline-block;margin:12px 8px 0 0;padding:12px 20px;border-radius:999px;background:var(--gold);color:#14251e;text-decoration:none;font-weight:850}.button.secondary{background:transparent;color:var(--gold);border:1px solid var(--gold)}footer{text-align:center;color:#9baea4;padding:24px 0 40px;font-size:.9rem}a{color:inherit}.breadcrumbs{color:var(--muted);font-size:.9rem}.breadcrumbs a{color:var(--gold)}</style>\n</head>\n<body><div class="wrap"><header class="top"><a class="brand" href="' + ORIGIN + '/"><img src="' + ORIGIN + '/Logodanrnamall.webp" alt="">DARNA MALL</a><a href="' + ORIGIN + '/" class="muted">Marketplace ↗</a></header><main>' + body + '</main><footer>© 2026 DARNA MALL · La marketplace tunisienne · <a href="' + ORIGIN + '/about.html">À propos</a></footer></div></body></html>\n';
}
export function renderRedirectHtml(targetUrl) {
  const target = htmlEscape(targetUrl);
  return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="' + target + '"><meta http-equiv="refresh" content="0;url=' + target + '"><title>Page déplacée · DARNA MALL</title></head><body><p>Cette page a changé d’adresse. <a href="' + target + '">Continuer vers DARNA MALL</a>.</p><script>location.replace(' + safeJson(targetUrl) + ')</script></body></html>\n';
}
export function buildProductSeoDescription({ product, store }) {
  const name=String(product?.name||'Produit DARNA MALL').replace(/\\s+/g,' ').trim(), shop=String(store?.store||'Boutique DARNA MALL').replace(/\\s+/g,' ').trim(), details=String(product?.details||'').replace(/\\s+/g,' ').trim(), rawCategory=String(product?.category||store?.category||'').trim(), city=String(store?.city||'').trim(), language=contentLanguage(name,details,shop,city).lang, category=readableCategory(rawCategory,language), price=formatProductPrice(product);
  const lead=details?name+' — '+details:(language==='ar'?'اكتشف '+name+' في متجر '+shop+' على DARNA MALL.':'Découvrez '+name+' dans la boutique '+shop+' sur DARNA MALL.');
  const context=language==='ar'?[category?'التصنيف: '+category+'.':'',price?'السعر: '+price+'.':'',city?'المدينة: '+city+'.':''].filter(Boolean).join(' '):[category?'Catégorie : '+category+'.':'',price?'Prix : '+price+'.':'',city?'Ville : '+city+'.':''].filter(Boolean).join(' ');
  const cleanLead=lead.replace(/\\s+/g,' ').trim(), cleanContext=context.replace(/\\s+/g,' ').trim();
  const leadLimit=Math.max(60,300-cleanContext.length-(cleanContext?1:0));
  return (cleanLead.slice(0,leadLimit)+(cleanContext?' '+cleanContext:'')).slice(0,300);
}
export function renderProductPage({ product, store, owner, url, storeUrl, appUrl }) {
  const name = String(product.name || 'Produit DARNA MALL').trim();
  const shop = String(store.store || 'Boutique DARNA MALL').trim();
  const language = contentLanguage(name, product.details, product.category, shop, store.city);
  const description = buildProductSeoDescription({ product, store });
  const category = String(product.category || store.category || '').trim();
  const city = String(store.city || '').trim();
  const images = imagesOf(product), productImage = images[0] || '', socialImage = productImage || ORIGIN + '/Logodanrnamall.webp';
  const price = priceOf(product), hasPrice = Number.isFinite(price) && price > 0;
  const seller = { '@type': 'Organization', name: shop, url: storeUrl };
  const productJsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', '@id': url + '#product',
    name, description, url, mainEntityOfPage: url, sku: String(product.id || ''),
    ...(images.length ? { image: images } : {}),
    ...(category ? { category } : {}),
    offers: hasPrice ? {
      '@type': 'Offer', url, priceCurrency: 'TND', price: price.toFixed(3),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition', seller
    } : undefined
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'DARNA MALL', item: ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: '@' + owner.username, item: publicProfileUrl(owner.username) },
      { '@type': 'ListItem', position: 3, name: shop, item: storeUrl },
      { '@type': 'ListItem', position: 4, name, item: url }
    ]
  };
  const jsonLd = { '@context': 'https://schema.org', '@graph': [productJsonLd, breadcrumbJsonLd] };
  const contextLine = [category, city].filter(Boolean).map(htmlEscape).join(' · ');
  const body = '<nav class="breadcrumbs" aria-label="Fil d’Ariane"><a href="' + ORIGIN + '/">DARNA MALL</a> / <a href="' + htmlEscape(publicProfileUrl(owner.username)) + '">@' + htmlEscape(owner.username) + '</a> / <a href="' + htmlEscape(storeUrl) + '">' + htmlEscape(shop) + '</a></nav>' +
    '<section class="hero"><p class="eyebrow">Produit · DARNA MALL</p><h1>' + htmlEscape(name) + '</h1>' +
    (contextLine ? '<p class="muted">' + contextLine + '</p>' : '') + '</section>' +
    '<section class="panel">' + (productImage ? '<img class="product-image" src="' + htmlEscape(productImage) + '" alt="' + htmlEscape(name) + '" loading="eager" fetchpriority="high">' : '') +
    '<p>' + htmlEscape(description) + '</p>' +
    (hasPrice ? '<p class="price">' + htmlEscape(price.toFixed(3)) + ' TND</p>' : '') +
    '<p class="muted">Disponible · ' + htmlEscape(shop) + (city ? ' · ' + htmlEscape(city) : '') + '</p>' +
    '<a class="button" href="' + htmlEscape(appUrl) + '">Voir et commander sur DARNA MALL</a><a class="button secondary" href="' + htmlEscape(storeUrl) + '">Voir la boutique</a></section>';
  const title = [name, hasPrice ? price.toFixed(3) + ' TND' : '', city, 'DARNA MALL'].filter(Boolean).join(' | ');
  return shell({ title, description, url, image: socialImage, type: 'product', jsonLd, body, ...language });
}
export function renderStorePage({ store, owner, url, products }) {
  const shop = String(store.store || 'Boutique DARNA MALL').trim();
  const description = String(store.description || ('Découvrez la boutique ' + shop + ' sur DARNA MALL.')).replace(/\s+/g, ' ').trim().slice(0, 300);
  const image = store.imageUrl || ORIGIN + '/Logodanrnamall.webp';
  const cards = products.map(item => '<a class="item" href="' + htmlEscape(item.url) + '">' + (item.image ? '<img src="' + htmlEscape(item.image) + '" alt="' + htmlEscape(item.name) + '">' : '') + '<strong>' + htmlEscape(item.name) + '</strong><small>' + (item.price > 0 ? htmlEscape(item.price.toFixed(3)) + ' TND · ' : '') + 'Découvrir le produit</small></a>').join('');
  const body = '<section class="hero"><p class="eyebrow">Boutique tunisienne</p><h1>' + htmlEscape(shop) + '</h1><p class="muted">' + htmlEscape(store.category || '') + (store.city ? ' · ' + htmlEscape(store.city) : '') + '</p></section>' +
    '<section class="panel"><p>' + htmlEscape(description) + '</p><p class="muted">Boutique de <a href="' + htmlEscape(publicProfileUrl(owner.username)) + '">@' + htmlEscape(owner.username) + '</a></p><div class="grid">' + (cards || '<p class="muted">Aucun produit disponible pour le moment.</p>') + '</div></section>';
  const language = contentLanguage(shop, store.description, store.category, store.city);
  return shell({ title: shop + ' | DARNA MALL', description, url, image, ...language, jsonLd: { '@context': 'https://schema.org', '@type': 'Store', name: shop, description, url, image, ...(store.city ? { address: { '@type': 'PostalAddress', addressLocality: store.city, addressCountry: 'TN' } } : {}), parentOrganization: { '@type': 'Organization', name: 'DARNA MALL' } }, body });
}
export function renderProfilePage({ owner, url, stores }) {
  const name = String(owner.name || owner.displayName || ('@' + owner.username));
  const description = String(owner.bio || ('Découvrez les boutiques de ' + name + ' sur DARNA MALL.')).replace(/\s+/g, ' ').trim().slice(0, 300);
  const image = owner.photoURL || owner.coverURL || ORIGIN + '/Logodanrnamall.webp';
  const cards = stores.map(item => '<a class="item" href="' + htmlEscape(item.url) + '">' + (item.image ? '<img src="' + htmlEscape(item.image) + '" alt="' + htmlEscape(item.name) + '">' : '') + '<strong>' + htmlEscape(item.name) + '</strong><small>' + htmlEscape(item.category || '') + (item.city ? ' · ' + htmlEscape(item.city) : '') + '</small></a>').join('');
  const body = '<section class="hero"><p class="eyebrow">Profil public DARNA MALL</p><h1>' + htmlEscape(name) + '</h1><p class="muted">@' + htmlEscape(owner.username) + '</p></section>' +
    '<section class="panel">' + (owner.photoURL ? '<img class="product-image" style="max-width:180px;max-height:180px;border-radius:50%" src="' + htmlEscape(owner.photoURL) + '" alt="' + htmlEscape(name) + '">' : '') + '<p>' + htmlEscape(description) + '</p><h2>Ses boutiques</h2><div class="grid">' + (cards || '<p class="muted">Aucune boutique publiée pour le moment.</p>') + '</div></section>';
  const language = contentLanguage(name, owner.bio);
  return shell({ title: name + ' (@' + owner.username + ') | DARNA MALL', description, url, image, ...language, jsonLd: { '@context': 'https://schema.org', '@type': 'ProfilePage', name, url, mainEntity: { '@type': 'Person', name, description, image, url } }, body });
}
async function firestoreGet(path) {
  const response = await fetch(API_ROOT + '/' + path.split('/').map(encodeURIComponent).join('/'), { headers: { accept: 'application/json' } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Firestore read failed (' + response.status + ') for ' + path);
  return response.json();
}
async function listDocuments(path) {
  const documents = []; let pageToken = '';
  do {
    const url = new URL(API_ROOT + '/' + path.split('/').map(encodeURIComponent).join('/'));
    url.searchParams.set('pageSize', '100'); if (pageToken) url.searchParams.set('pageToken', pageToken);
    const response = await fetch(url, { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error('Firestore list failed (' + response.status + ') for ' + path);
    const data = await response.json(); documents.push(...(data.documents || [])); pageToken = data.nextPageToken || '';
  } while (pageToken);
  return documents;
}
async function listPublishedStores() {
  const documents = []; let cursor = '';
  for (;;) {
    const structuredQuery = { from: [{ collectionId: 'stores' }], where: { fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } } }, orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: 1000 };
    if (cursor) structuredQuery.startAt = { values: [{ referenceValue: cursor }], before: false };
    const response = await fetch(API_ROOT + ':runQuery', { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: JSON.stringify({ structuredQuery }) });
    if (!response.ok) throw new Error('Firestore published-store query failed (' + response.status + ')');
    const rows = await response.json(), page = (Array.isArray(rows) ? rows : []).map(row => row.document).filter(Boolean);
    documents.push(...page); if (page.length < 1000) break;
    const nextCursor = page[page.length - 1].name; if (!nextCursor || nextCursor === cursor) throw new Error('Firestore store pagination did not advance'); cursor = nextCursor;
  }
  return documents;
}
function idOf(document) { return String(document.name || '').split('/').pop(); }
function safeGeneratedPath(path) {
  return typeof path === 'string' && /^@[a-z0-9_]{3,24}(?:\/[\p{L}\p{N}-]+){0,2}\/index\.html$/u.test(path);
}
async function readManifest() {
  try { const value = JSON.parse(await readFile(MANIFEST, 'utf8')); return { entries: Array.isArray(value.entries) ? value.entries : [], aliases: Array.isArray(value.aliases) ? value.aliases : [] }; }
  catch { return { entries: [], aliases: [] }; }
}
function sitemapUrl(url, lastmod = '') { return '<url><loc>' + xmlEscape(url) + '</loc>' + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + '</url>'; }
function sitemapImage(url, title) { return '<image:image><image:loc>' + xmlEscape(url) + '</image:loc><image:title>' + xmlEscape(title) + '</image:title></image:image>'; }

async function main() {
  const storeDocs = await listPublishedStores();
  const previous = await readManifest(), previousByKey = new Map(previous.entries.map(entry => [entry.key, entry]));
  const profiles = new Map(), grouped = new Map(), pages = new Map(), entries = [], productUrls = [], publicUrls = new Map(), storeRows = [];

  for (const doc of storeDocs) {
    const id = idOf(doc), store = { id, ...decodeFields(doc.fields || {}) };
    if (store.published !== true) continue;
    const ownerUid = String(store.ownerUid || id);
    if (!profiles.has(ownerUid)) {
      const profileDoc = await firestoreGet('publicProfiles/' + ownerUid);
      const profile = profileDoc ? decodeFields(profileDoc.fields || {}) : {};
      profiles.set(ownerUid, { ...profile, uid: ownerUid, username: usernameSlug(profile.username, 'vendeur-' + ownerUid.replace(/[^a-z0-9]/gi, '').slice(-8).toLowerCase()) });
    }
    if (!grouped.has(ownerUid)) grouped.set(ownerUid, []);
    grouped.get(ownerUid).push({ id, store, owner: profiles.get(ownerUid) });
  }

  for (const [ownerUid, ownerStores] of grouped) {
    const owner = profiles.get(ownerUid), profileKey = 'profile:' + ownerUid;
    const profilePath = '@' + owner.username + '/index.html', profileUrl = publicProfileUrl(owner.username);
    entries.push({ key: profileKey, type: 'profile', path: profilePath, url: profileUrl, ownerUid });
    publicUrls.set(profileUrl, sitemapUrl(profileUrl, lastModified(owner.updatedAt)));
    const usedStoreSlugs = new Set(), storeCards = [];
    for (const item of ownerStores) {
      const storeSlug = chooseUniqueSlug(item.store.store || 'boutique', item.id, usedStoreSlugs);
      const path = '@' + owner.username + '/' + storeSlug + '/index.html', url = publicStoreUrl(owner.username, storeSlug);
      entries.push({ key: 'store:' + item.id, type: 'store', path, url, ownerUid, storeId: item.id, slug: storeSlug, slugBase: slug(item.store.store || 'boutique', 'boutique') });
      publicUrls.set(url, sitemapUrl(url, lastModified(item.store.updatedAt, item.store.createdAt)));
      storeCards.push({ name: item.store.store || 'Boutique', category: item.store.category || '', city: item.store.city || '', image: item.store.imageUrl || '', url });
      storeRows.push({ ...item, owner, storeSlug, storeUrl: url, storePath: path });
    }
    pages.set(profilePath, renderProfilePage({ owner, url: profileUrl, stores: storeCards }));
  }

  for (const item of storeRows) {
    const productDocs = await listDocuments('stores/' + item.id + '/products'), productCards = [], usedProductSlugs = new Set();
    for (const doc of productDocs) {
      const id = idOf(doc), product = { id, ...decodeFields(doc.fields || {}) };
      if (!isPublicProduct(product)) continue;
      const productSlug = chooseUniqueSlug(product.name, id, usedProductSlugs);
      const path = '@' + item.owner.username + '/' + item.storeSlug + '/' + productSlug + '/index.html';
      const url = publicProductUrl(item.owner.username, item.storeSlug, productSlug) + '/';
      const appUrl = ORIGIN + '/?product=' + encodeURIComponent(item.id) + '&id=' + encodeURIComponent(id);
      const images = imagesOf(product), image = images[0] || '';
      const price = priceOf(product);
      entries.push({ key: 'product:' + item.id + ':' + id, type: 'product', path, url, ownerUid: item.owner.uid, storeId: item.id, productId: id, slug: productSlug, slugBase: slug(product.name) });
      productCards.push({ name: product.name, image, price, url });
      const imageXml = images.map(source => sitemapImage(source, product.name)).join('');
      const modified = lastModified(product.updatedAt, product.createdAt, item.store.updatedAt);
      productUrls.push('<url><loc>' + xmlEscape(url) + '</loc>' + (modified ? '<lastmod>' + modified + '</lastmod>' : '') + imageXml + '</url>');
      pages.set(path, renderProductPage({ product, store: item.store, owner: item.owner, url, storeUrl: item.storeUrl, appUrl }));
    }
    pages.set(item.storePath, renderStorePage({ store: item.store, owner: item.owner, url: item.storeUrl, products: productCards }));
  }
  const currentByKey = new Map(entries.map(entry => [entry.key, entry])), aliases = [];
  for (const alias of previous.aliases) if (currentByKey.has(alias.key) && safeGeneratedPath(alias.path) && !pages.has(alias.path)) aliases.push(alias);
  for (const old of previous.entries) {
    const current = currentByKey.get(old.key);
    if (current && old.path !== current.path && safeGeneratedPath(old.path) && !pages.has(old.path)) aliases.push({ key: old.key, path: old.path });
  }
  const uniqueAliases = new Map(aliases.map(alias => [alias.key + ':' + alias.path, alias]));
  for (const alias of uniqueAliases.values()) {
    const current = currentByKey.get(alias.key);
    if (current && !pages.has(alias.path)) pages.set(alias.path, renderRedirectHtml(current.url));
  }
  for (const oldPath of [...previous.entries.map(entry => entry.path), ...previous.aliases.map(alias => alias.path)]) {
    if (safeGeneratedPath(oldPath) && !pages.has(oldPath)) await rm(new URL('../' + oldPath, import.meta.url), { force: true });
  }
  for (const [path, html] of pages) {
    const target = fileURLToPath(new URL('../' + path, import.meta.url));
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');
  }
  await writeFile(MANIFEST, JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), entries, aliases: [...uniqueAliases.values()] }, null, 2) + '\n', 'utf8');
  const directoryRows = storeRows.map(item => ({ name: item.store.store || 'Boutique', city: item.store.city || '', url: item.storeUrl }));
  const currentHome = await readFile(HOME_PAGE, 'utf8');
  await writeFile(HOME_PAGE, updateHomeStoreLinks(currentHome, directoryRows), 'utf8');
  await writeFile(ABOUT_PAGE, renderAboutPage(), 'utf8');

  const publicBody = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [sitemapUrl(ORIGIN + '/'), sitemapUrl(ORIGIN + '/about.html'), sitemapUrl(ORIGIN + '/privacy.html'), sitemapUrl(ORIGIN + '/terms.html'), ...publicUrls.values()].join('\n') + '\n</urlset>\n';
  const productBody = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + productUrls.join('\n') + '\n</urlset>\n';
  const indexBody = '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<sitemap><loc>' + ORIGIN + '/sitemap-public.xml</loc></sitemap>\n<sitemap><loc>' + ORIGIN + '/sitemap-products.xml</loc></sitemap>\n</sitemapindex>\n';
  await writeFile(PUBLIC_SITEMAP, publicBody, 'utf8');
  await writeFile(PRODUCT_SITEMAP, productBody, 'utf8');
  await writeFile(SITEMAP_INDEX, indexBody, 'utf8');
  console.log('Generated ' + entries.length + ' public profile, store and product pages; ' + uniqueAliases.size + ' legacy redirects; ' + productUrls.length + ' product sitemap entries.');
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file://').href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}

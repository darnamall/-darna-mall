import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'darna-mall-216';
const ORIGIN = 'https://app.darnamall.tn';
const API_ROOT = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents';
const OUTPUT = new URL('../sitemap-products.xml', import.meta.url);
const PRODUCT_ROOT = new URL('../products/', import.meta.url);
const MANIFEST = new URL('../products/.darna-generated-manifest.json', import.meta.url);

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
export function productCanonicalUrl(storeId, store, product, owner = null) {
  const username = slug(owner?.username || ('boutique-' + (store?.ownerUid || storeId)));
  const storeSlug = slug(store?.store || 'boutique', 'boutique');
  const productSlug = slug(product?.name || 'produit');
  const productPath = '@' + username + '/' + storeSlug + '/' + encodeURIComponent(String(storeId)) + '/' + encodeURIComponent(String(product.id) + '--' + productSlug);
  const url = new URL('/', ORIGIN);
  url.searchParams.set('product', productPath);
  return url.href;
}
export function productSeoUrl(storeId, productId) {
  return ORIGIN + '/products/' + encodeURIComponent(String(storeId)) + '/' + encodeURIComponent(String(productId)) + '/';
}
export function productPagePath(storeId, productId) {
  return 'products/' + encodeURIComponent(String(storeId)) + '/' + encodeURIComponent(String(productId)) + '/index.html';
}
export function assertNonEmptyUrls(urls) {
  if (!urls || urls.size === 0) {
    throw new Error('Refusing to write an empty product sitemap: no public product URLs were found');
  }
  return urls;
}
export function xmlEscape(value) {
  return String(value ?? '').replace(/[<>&"']/g, char => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;'
  })[char]);
}
const htmlEscape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}
export function renderProductHtml({ product, store, seoUrl, appUrl }) {
  const name = String(product.name || 'Produit DARNA MALL').trim().slice(0, 160);
  const shop = String(store.store || 'Boutique DARNA MALL').trim().slice(0, 120);
  const description = String(product.details || ('Découvrez ' + name + ' chez ' + shop + ' sur DARNA MALL.'))
    .replace(/\s+/g, ' ').trim().slice(0, 300);
  const images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
    .filter(value => typeof value === 'string' && value.startsWith('https://res.cloudinary.com/')))];
  const image = images[0] || ORIGIN + '/Logodanrnamall.webp';
  const basePrice = Number(product.price || 0);
  const discountPrice = Number(product.discountPrice || 0);
  const price = discountPrice > 0 && basePrice > 0 && discountPrice < basePrice ? discountPrice : basePrice;
  const hasPrice = Number.isFinite(price) && price > 0;
  const offer = hasPrice ? {
    '@type': 'Offer', url: seoUrl, priceCurrency: 'TND', price: price.toFixed(3),
    itemCondition: 'https://schema.org/NewCondition',
    ...(product.available === true ? { availability: 'https://schema.org/InStock' } : {}),
    ...(product.available === false ? { availability: 'https://schema.org/OutOfStock' } : {}),
    seller: { '@type': 'Organization', name: shop }
  } : undefined;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Product', name, description,
    url: seoUrl, sku: String(product.id || ''), image: images.length ? images : [image],
    ...(product.category || store.category ? { category: product.category || store.category } : {}),
    ...(offer ? { offers: offer } : {})
  };
  const priceMarkup = hasPrice ? '<p class="price">' + htmlEscape(price.toFixed(3)) + ' TND</p>' : '';
  return '<!doctype html>\n<html lang="fr" dir="ltr">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + htmlEscape(name) + ' · ' + htmlEscape(shop) + ' | DARNA MALL</title>\n' +
    '<meta name="description" content="' + htmlEscape(description) + '">\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
    '<link rel="canonical" href="' + htmlEscape(seoUrl) + '">\n' +
    '<meta property="og:type" content="product"><meta property="og:site_name" content="DARNA MALL">\n' +
    '<meta property="og:title" content="' + htmlEscape(name + ' · ' + shop) + '">\n' +
    '<meta property="og:description" content="' + htmlEscape(description) + '">\n' +
    '<meta property="og:url" content="' + htmlEscape(seoUrl) + '"><meta property="og:image" content="' + htmlEscape(image) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + htmlEscape(name) + '">\n' +
    '<meta name="twitter:description" content="' + htmlEscape(description) + '"><meta name="twitter:image" content="' + htmlEscape(image) + '">\n' +
    (hasPrice ? '<meta property="product:price:amount" content="' + htmlEscape(price.toFixed(3)) + '"><meta property="product:price:currency" content="TND">\n' : '') +
    '<script type="application/ld+json">' + safeJson(jsonLd) + '</script>\n' +
    '<style>body{margin:0;padding:32px 18px;background:#f7f8f6;color:#173b32;font:16px/1.6 system-ui,sans-serif}.card{max-width:760px;margin:5vh auto;padding:28px;background:#fff;border:1px solid #e5e9e5;border-radius:22px}img{display:block;max-width:100%;max-height:480px;object-fit:contain;margin:20px auto;border-radius:14px}h1{line-height:1.2}.brand{color:#99752c;font-weight:800;letter-spacing:.08em}.price{font-size:1.35rem;font-weight:800}.cta{display:inline-block;margin-top:12px;padding:12px 20px;background:#123d32;color:#fff;text-decoration:none;border-radius:12px;font-weight:700}</style>\n' +
    '</head>\n<body><main class="card"><p class="brand">DARNA MALL</p><p>' + htmlEscape(shop) + '</p>\n' +
    '<h1>' + htmlEscape(name) + '</h1><img src="' + htmlEscape(image) + '" alt="' + htmlEscape(name) + '">\n' +
    '<p>' + htmlEscape(description) + '</p>' + priceMarkup +
    '<a class="cta" href="' + htmlEscape(appUrl) + '">Voir le produit sur DARNA MALL</a>\n' +
    '</main></body></html>\n';
}
async function listPublishedStores() {
  const documents = [];
  let cursor = '';
  for (;;) {
    const structuredQuery = {
      from: [{ collectionId: 'stores' }],
      where: { fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } } },
      orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }],
      limit: 1000
    };
    if (cursor) structuredQuery.startAt = { values: [{ referenceValue: cursor }], before: false };
    const response = await fetch(API_ROOT + ':runQuery', {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({ structuredQuery })
    });
    if (!response.ok) throw new Error('Firestore published-store query failed (' + response.status + ')');
    const rows = await response.json();
    const page = (Array.isArray(rows) ? rows : []).map(row => row.document).filter(Boolean);
    documents.push(...page);
    if (page.length < 1000) break;
    const nextCursor = page[page.length - 1].name;
    if (!nextCursor || nextCursor === cursor) throw new Error('Firestore store pagination did not advance');
    cursor = nextCursor;
  }
  return documents;
}
async function listDocuments(collectionPath) {
  const documents = [];
  let pageToken = '';
  do {
    const url = new URL(API_ROOT + '/' + collectionPath);
    url.searchParams.set('pageSize', '100');
    if (pageToken) url.searchParams.set('pageToken', pageToken);
    const response = await fetch(url, { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error('Firestore list failed (' + response.status + ') for ' + collectionPath);
    const data = await response.json();
    documents.push(...(data.documents || []));
    pageToken = data.nextPageToken || '';
  } while (pageToken);
  return documents;
}
async function getPublicProfile(uid) {
  if (!uid) return null;
  const response = await fetch(API_ROOT + '/publicProfiles/' + encodeURIComponent(uid), { headers: { accept: 'application/json' } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Public profile lookup failed (' + response.status + ')');
  const data = await response.json();
  return decodeFields(data.fields || {});
}
function timestampDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}
async function previousGeneratedPaths() {
  try {
    const parsed = JSON.parse(await readFile(MANIFEST, 'utf8'));
    return Array.isArray(parsed) ? parsed.filter(path => typeof path === 'string' && /^products\/[^/]+\/[^/]+\/index\.html$/.test(path)) : [];
  } catch { return []; }
}
async function main() {
  const stores = await listPublishedStores();
  const profileCache = new Map();
  const urls = new Map();
  const pages = new Map();
  for (const storeDoc of stores) {
    const storeId = storeDoc.name.split('/').pop();
    const store = decodeFields(storeDoc.fields || {});
    if (store.published !== true) continue;
    const ownerUid = String(store.ownerUid || storeId);
    if (!profileCache.has(ownerUid)) profileCache.set(ownerUid, getPublicProfile(ownerUid));
    const owner = await profileCache.get(ownerUid);
    const products = await listDocuments('stores/' + encodeURIComponent(storeId) + '/products');
    for (const productDoc of products) {
      const productId = productDoc.name.split('/').pop();
      const product = { id: productId, ...decodeFields(productDoc.fields || {}) };
      if (product.available === false || !String(product.name || '').trim()) continue;
      const seoUrl = productSeoUrl(storeId, productId);
      const appUrl = productCanonicalUrl(storeId, store, product, owner);
      const lastmod = timestampDate(product.updatedAt || product.createdAt || store.updatedAt);
      const images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
        .filter(value => typeof value === 'string' && value.startsWith('https://res.cloudinary.com/')))];
      const imageXml = images.map(image => '<image:image><image:loc>' + xmlEscape(image) + '</image:loc><image:title>' + xmlEscape(product.name) + '</image:title></image:image>').join('');
      urls.set(seoUrl, '<url><loc>' + xmlEscape(seoUrl) + '</loc>' + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + imageXml + '</url>');
      pages.set(productPagePath(storeId, productId), renderProductHtml({ product, store, seoUrl, appUrl }));
    }
  }
  assertNonEmptyUrls(urls);
  const oldPaths = await previousGeneratedPaths();
  const newPaths = new Set(pages.keys());
  for (const oldPath of oldPaths) {
    if (!newPaths.has(oldPath)) await rm(new URL('../' + oldPath, import.meta.url), { force: true });
  }
  for (const [path, content] of pages) {
    const target = new URL('../' + path, import.meta.url);
    await mkdir(dirname(target.pathname), { recursive: true });
    await writeFile(target, content, 'utf8');
  }
  await mkdir(PRODUCT_ROOT, { recursive: true });
  await writeFile(MANIFEST, JSON.stringify([...pages.keys()].sort(), null, 2) + '\n', 'utf8');
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + [...urls.values()].join('\n') + '\n</urlset>\n';
  await writeFile(OUTPUT, body, 'utf8');
  console.log('Generated ' + urls.size + ' public product pages and sitemap entries');
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file://').href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}

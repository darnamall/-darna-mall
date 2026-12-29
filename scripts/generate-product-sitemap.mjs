import { writeFile } from 'node:fs/promises';

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'darna-mall-216';
const ORIGIN = 'https://app.darnamall.tn';
const API_ROOT = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents';
const OUTPUT = new URL('../sitemap-products.xml', import.meta.url);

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
async function main() {
  const stores = await listPublishedStores();
  const profileCache = new Map();
  const urls = new Map();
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
      const loc = productCanonicalUrl(storeId, store, product, owner);
      const lastmod = timestampDate(product.updatedAt || product.createdAt || store.updatedAt);
      const images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
        .filter(value => typeof value === 'string' && value.startsWith('https://res.cloudinary.com/')))];
      const imageXml = images.map(image => '<image:image><image:loc>' + xmlEscape(image) + '</image:loc><image:title>' + xmlEscape(product.name) + '</image:title></image:image>').join('');
      urls.set(loc, '<url><loc>' + xmlEscape(loc) + '</loc>' + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + imageXml + '</url>');
    }
  }
  assertNonEmptyUrls(urls);
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + [...urls.values()].join('\n') + '\n</urlset>\n';
  await writeFile(OUTPUT, body, 'utf8');
  console.log('Generated ' + urls.size + ' public product URLs in sitemap-products.xml');
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file://').href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}

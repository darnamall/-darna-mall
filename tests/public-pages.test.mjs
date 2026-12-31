import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeFirestoreValue, decodeFields, slug, usernameSlug, chooseUniqueSlug,
  publicProfileUrl, publicStoreUrl, publicProductUrl, isPublicProduct, readableCategory, contentLanguage, formatProductPrice, renderStoreDirectoryLinks, updateHomeStoreLinks,
  renderProductPage, buildProductSeoDescription, renderStorePage, renderProfilePage, renderRedirectHtml, renderAboutPage, lastModified
} from '../scripts/generate-public-pages.mjs';

test('decodes Firestore primitive, array and map values', () => {
  assert.equal(decodeFirestoreValue({ stringValue: 'Sac' }), 'Sac');
  assert.equal(decodeFirestoreValue({ integerValue: '12500' }), 12500);
  assert.deepEqual(decodeFirestoreValue({ arrayValue: { values: [{ stringValue: 'a' }, { stringValue: 'b' }] } }), ['a', 'b']);
  assert.deepEqual(decodeFields({ name: { stringValue: 'Produit' }, active: { booleanValue: true } }), { name: 'Produit', active: true });
});

test('builds the approved public URL hierarchy without exposing document IDs', () => {
  assert.equal(publicProfileUrl('houssem'), 'https://app.darnamall.tn/@houssem/');
  assert.equal(publicProfileUrl('vendeur-f6x1ati1'), 'https://app.darnamall.tn/@vendeur-f6x1ati1/');
  assert.equal(publicStoreUrl('houssem', 'Gaming Store'), 'https://app.darnamall.tn/@houssem/gaming-store/');
  assert.equal(publicProductUrl('houssem', 'Gaming Store', 'Cable USB Type C'), 'https://app.darnamall.tn/@houssem/gaming-store/cable-usb-type-c');
});

test('creates deterministic unique slugs only when names collide', () => {
  const used = new Set();
  assert.equal(chooseUniqueSlug('Cable USB Type C', 'product-001', used), 'cable-usb-type-c');
  assert.equal(chooseUniqueSlug('Cable USB Type C', 'product-002', used), 'cable-usb-type-c-duct002');
  assert.equal(usernameSlug('@houssem_1'), 'houssem_1');
  assert.equal(usernameSlug('bad name', 'vendeur-test'), 'vendeur-test');
  assert.equal(slug('  '), 'produit');
});

test('renders crawlable product HTML with canonical, social metadata and Product JSON-LD', () => {
  const html = renderProductPage({
    product: { id: 'internal-id-123', name: 'Gâteau pistache', details: 'Création artisanale', price: 32, available: true, imageUrl: 'https://res.cloudinary.com/demo/image/upload/p1.jpg' },
    store: { store: 'Délices', category: 'Traiteur', city: 'Tunis' },
    owner: { username: 'houssem', name: 'Houssem' },
    url: 'https://app.darnamall.tn/@houssem/delices/gateau-pistache',
    storeUrl: 'https://app.darnamall.tn/@houssem/delices/',
    appUrl: 'https://app.darnamall.tn/?product=store123&id=product123'
  });
  assert.ok(html.includes('<h1>Gâteau pistache</h1>'));
  assert.ok(html.includes('rel="canonical" href="https://app.darnamall.tn/@houssem/delices/gateau-pistache"'));
  assert.ok(html.includes('"@type":"Product"'));
  assert.ok(html.includes('"priceCurrency":"TND"'));
  assert.ok(html.includes('32.000 TND'));
  assert.ok(html.includes('Tunis'));
  assert.ok(html.includes('Gâteau pistache | 32.000 TND | Tunis | DARNA MALL'));
  assert.ok(html.includes('lang="fr" dir="ltr"'));
  assert.ok(html.includes('og:image'));
  assert.ok(html.includes('internal-id-123'));
  assert.ok(html.includes('href="https://app.darnamall.tn/@houssem/delices/"'));
});

test('does not label the marketplace logo as the product image when no product photo exists', () => {
  const html = renderProductPage({
    product: { id: 'without-photo', name: 'Produit sans photo', price: 12, available: true },
    store: { store: 'Boutique test' },
    owner: { username: 'houssem' },
    url: 'https://app.darnamall.tn/@houssem/boutique-test/produit-sans-photo/',
    storeUrl: 'https://app.darnamall.tn/@houssem/boutique-test/',
    appUrl: 'https://app.darnamall.tn/'
  });
  const jsonText = html.split('<script type="application/ld+json">')[1].split('</script>')[0];
  const json = JSON.parse(jsonText);
  const product = json['@graph'].find(item => item['@type'] === 'Product');
  assert.equal('image' in product, false);
  assert.ok(!html.includes('class="product-image"'));
  assert.ok(html.includes('og:image'));
});

test('builds useful product descriptions from real product and store fields without inventing attributes', () => {
  const description = buildProductSeoDescription({
    product: { name: 'كعابر اللوز', details: 'حلويات تونسية باللوز', category: 'food', price: 18 },
    store: { store: 'Kaark warka', city: 'Zaghouan' }
  });
  assert.ok(description.includes('حلويات تونسية باللوز'));
  assert.ok(description.startsWith('كعابر اللوز'));
  assert.ok(description.includes('مأكولات ومنتجات منزلية'));
  assert.ok(description.includes('18.000 TND'));
  assert.ok(description.includes('Zaghouan'));
  assert.ok(!description.includes('500 g'));
});

test('uses a truthful fallback description when product details are missing', () => {
  const description = buildProductSeoDescription({
    product: { name: 'كعك ورقة' },
    store: { store: 'Kaark warka' }
  });
  assert.ok(description.includes('كعك ورقة'));
  assert.ok(description.includes('Kaark warka'));
  assert.ok(description.includes('DARNA MALL'));
});

test('renders profile and store pages linking to their hierarchical children', () => {
  const profile = renderProfilePage({ owner: { username: 'houssem', name: 'Houssem' }, url: 'https://app.darnamall.tn/@houssem/', stores: [{ name: 'Gaming Store', url: 'https://app.darnamall.tn/@houssem/gaming-store/' }] });
  assert.ok(profile.includes('"@type":"ProfilePage"'));
  assert.ok(profile.includes('href="https://app.darnamall.tn/@houssem/gaming-store/"'));
  const store = renderStorePage({ store: { store: 'Gaming Store' }, owner: { username: 'houssem' }, url: 'https://app.darnamall.tn/@houssem/gaming-store/', products: [{ name: 'Cable', url: 'https://app.darnamall.tn/@houssem/gaming-store/cable/' }] });
  assert.ok(store.includes('"@type":"Store"'));
  assert.ok(store.includes('href="https://app.darnamall.tn/@houssem/gaming-store/cable/"'));
});

test('keeps a visible redirect for a renamed public URL', () => {
  const html = renderRedirectHtml('https://app.darnamall.tn/@houssem/gaming-store/cable/');
  assert.ok(html.includes('http-equiv="refresh"'));
  assert.ok(html.includes('location.replace'));
  assert.ok(html.includes('rel="canonical"'));
});

test('sets Arabic language and right-to-left direction for Arabic product content', () => { const html=renderProductPage({product:{id:'ar-1',name:'كعك ورقة',details:'حلويات تونسية تقليدية',price:24},store:{store:'حلويات دارنا',city:'تونس',category:'food'},owner:{username:'houssem'},url:'https://app.darnamall.tn/@houssem/delices/kaak/',storeUrl:'https://app.darnamall.tn/@houssem/delices/',appUrl:'https://app.darnamall.tn/'}); assert.ok(html.includes('<html lang="ar" dir="rtl">')); assert.ok(html.includes('24.000 TND')); assert.ok(html.includes('تونس')); });

test('filters deleted, unpublished and unavailable products', () => {
  assert.equal(isPublicProduct({name:'Visible',available:true}),true);
  assert.equal(isPublicProduct({name:'Hidden',published:false}),false);
  assert.equal(isPublicProduct({name:'Hidden',available:false}),false);
  assert.equal(isPublicProduct({name:'Deleted',deletedAt:'2026-12-01'}),false);
  assert.equal(isPublicProduct({name:'Unpublished',status:'unpublished'}),false);
});
test('uses readable category labels and detects Arabic direction', () => {
  assert.equal(readableCategory('food','fr'),'Cuisine et produits faits maison');
  assert.equal(readableCategory('food','ar'),'مأكولات ومنتجات منزلية');
  assert.deepEqual(contentLanguage('Produit français'),{lang:'fr',dir:'ltr'});
  assert.deepEqual(contentLanguage('منتج عربي'),{lang:'ar',dir:'rtl'});
});
test('adds crawlable store links to homepage markers', () => {
  const html=updateHomeStoreLinks('<main><!-- DARNA SEO STORES START --><!-- DARNA SEO STORES END --></main>',[{name:'Boutique A',city:'Tunis',url:'https://app.darnamall.tn/@a/boutique-a/'}]);
  assert.ok(html.includes('<a class="seo-store-link" href="https://app.darnamall.tn/@a/boutique-a/">Boutique A · Tunis</a>'));
});
test('renders the about page linked from generated pages', () => { assert.ok(renderAboutPage().includes('À propos de DARNA MALL')); });

test('uses the newest real modification timestamp for lastmod', () => {
  assert.equal(lastModified('2026-12-20T10:00:00Z','2026-12-31T08:00:00Z','2026-12-25T00:00:00Z'),'2026-12-31');
  assert.equal(lastModified('not-a-date',null),'');
});

import { slug as edgeSlug, usernameSlug as edgeUsernameSlug, uniqueSlug as edgeUniqueSlug, dateOnly as edgeDateOnly, isPublicProduct as edgeIsPublicProduct, productPublicUrl, redirectedUsernameUrl, manifestPathForRequest } from '../workers/seo-router.mjs';

test('edge URL helpers preserve the approved profile/store/product URL structure', () => {
  assert.equal(productPublicUrl('Houssem','Gaming Store','Cable USB Type C'),'https://app.darnamall.tn/@houssem/gaming-store/cable-usb-type-c');
  assert.equal(edgeUsernameSlug('@houssem_1'),'houssem_1');
  assert.equal(edgeSlug('Cable USB Type C'),'cable-usb-type-c');
  assert.equal(edgeIsPublicProduct({name:'Visible',published:true}),true);
  assert.equal(edgeIsPublicProduct({name:'Hidden',published:false}),false);
  const used=new Set();
  assert.equal(edgeUniqueSlug('Gaming Store','store-001',used),'gaming-store');
  assert.equal(edgeUniqueSlug('Gaming Store','store-002',used),'gaming-store-tore002');
});

test('edge lastmod uses the latest valid timestamp', () => {
  assert.equal(edgeDateOnly('2026-12-20T10:00:00Z','2026-12-31T08:00:00Z'),'2026-12-31');
});

test('username redirect preserves store/product suffix and query string', () => {
  const target=redirectedUsernameUrl(new URL('https://app.darnamall.tn/@old-name/shop/item?ref=share'),'new_name');
  assert.equal(target.toString(),'https://app.darnamall.tn/@new_name/shop/item?ref=share');
});

test('manifest lookup resolves historical profile, store and product paths', () => {
  assert.equal(manifestPathForRequest(new URL('https://app.darnamall.tn/@old/')),'@old/index.html');
  assert.equal(manifestPathForRequest(new URL('https://app.darnamall.tn/@old/shop/')),'@old/shop/index.html');
  assert.equal(manifestPathForRequest(new URL('https://app.darnamall.tn/@old/shop/item')),'@old/shop/item/index.html');
});

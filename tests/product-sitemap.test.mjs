import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assertNonEmptyUrls, decodeFirestoreValue, decodeFields, productCanonicalUrl,
  productPagePath, productSeoUrl, renderProductHtml, slug, xmlEscape
} from '../scripts/generate-product-sitemap.mjs';

test('decodes Firestore primitive, array and map values', () => {
  assert.equal(decodeFirestoreValue({ stringValue: 'Sac' }), 'Sac');
  assert.equal(decodeFirestoreValue({ integerValue: '12500' }), 12500);
  assert.deepEqual(decodeFirestoreValue({ arrayValue: { values: [{ stringValue: 'a' }, { stringValue: 'b' }] } }), ['a', 'b']);
  assert.deepEqual(decodeFields({ name: { stringValue: 'Produit' }, active: { booleanValue: true } }), { name: 'Produit', active: true });
});
test('keeps the app permalink separate from the indexable static product page', () => {
  const appUrl = new URL(productCanonicalUrl('store 1', { store: 'Ma Boutique', ownerUid: 'owner1' }, { id: 'p/1', name: 'Sac artisanal' }, { username: 'vendeur_1' }));
  assert.equal(appUrl.origin, 'https://app.darnamall.tn');
  assert.equal(appUrl.searchParams.get('product'), '@vendeur-1/ma-boutique/store%201/p%2F1--sac-artisanal');
  assert.equal(productSeoUrl('store 1', 'p/1'), 'https://app.darnamall.tn/products/store%201/p%2F1/');
  assert.equal(productPagePath('store 1', 'p/1'), 'products/store%201/p%2F1/index.html');
});
test('renders crawlable product HTML with canonical, Product JSON-LD and app CTA', () => {
  const html = renderProductHtml({
    product: { id: 'p1', name: 'Gâteau pistache', details: 'Création artisanale', price: 32, available: true, imageUrl: 'https://res.cloudinary.com/demo/image/upload/p1.jpg' },
    store: { store: 'Délices', category: 'Traiteur' },
    seoUrl: 'https://app.darnamall.tn/products/s1/p1/',
    appUrl: 'https://app.darnamall.tn/?product=%40seller%2Fdelices%2Fs1%2Fp1--gateau'
  });
  assert.match(html, /<h1>Gâteau pistache<\/h1>/);
  assert.match(html, /rel="canonical" href="https:\/\/app\.darnamall\.tn\/products\/s1\/p1\/"/);
  assert.match(html, /"@type":"Product"/);
  assert.match(html, /"priceCurrency":"TND"/);
  assert.match(html, /href="https:\/\/app\.darnamall\.tn\/\?product=/);
  assert.doesNotMatch(html, /location\.replace/);
});
test('uses safe fallback slugs and escapes XML values', () => {
  assert.equal(slug('  '), 'produit');
  assert.equal(xmlEscape('A&B <C> "D"'), 'A&amp;B &lt;C&gt; &quot;D&quot;');
});
test('refuses to generate an empty product sitemap', () => {
  assert.throws(() => assertNonEmptyUrls(new Map()), /Refusing to write an empty product sitemap/);
  assert.equal(assertNonEmptyUrls(new Map([['https://app.darnamall.tn/products/s/p/', '<url/>']])).size, 1);
});

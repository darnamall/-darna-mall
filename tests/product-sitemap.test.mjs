import test from 'node:test';
import assert from 'node:assert/strict';
import { assertNonEmptyUrls, decodeFirestoreValue, decodeFields, productCanonicalUrl, slug, xmlEscape } from '../scripts/generate-product-sitemap.mjs';

test('decodes Firestore primitive, array and map values', () => {
  assert.equal(decodeFirestoreValue({ stringValue: 'Sac' }), 'Sac');
  assert.equal(decodeFirestoreValue({ integerValue: '12500' }), 12500);
  assert.deepEqual(decodeFirestoreValue({ arrayValue: { values: [{ stringValue: 'a' }, { stringValue: 'b' }] } }), ['a', 'b']);
  assert.deepEqual(decodeFields({ name: { stringValue: 'Produit' }, active: { booleanValue: true } }), { name: 'Produit', active: true });
});
test('creates the same stable query permalink shape used by product-seo.js', () => {
  const url = new URL(productCanonicalUrl('store 1', { store: 'Ma Boutique', ownerUid: 'owner1' }, { id: 'p/1', name: 'Sac artisanal' }, { username: 'vendeur_1' }));
  assert.equal(url.origin, 'https://app.darnamall.tn');
  assert.equal(url.searchParams.get('product'), '@vendeur-1/ma-boutique/store%201/p%2F1--sac-artisanal');
});
test('uses safe fallback slugs and escapes XML values', () => {
  assert.equal(slug('  '), 'produit');
  assert.equal(xmlEscape('A&B <C> "D"'), 'A&amp;B &lt;C&gt; &quot;D&quot;');
});

test('refuses to generate an empty product sitemap', () => {
  assert.throws(
    () => assertNonEmptyUrls(new Map()),
    /Refusing to write an empty product sitemap/
  );
  assert.equal(assertNonEmptyUrls(new Map([['https://app.darnamall.tn/?product=p', '<url/>']])).size, 1);
});

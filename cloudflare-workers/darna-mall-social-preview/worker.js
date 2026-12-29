// DARNA MALL Social Preview Worker
// Source-only update: deployment and Cloudflare route changes are separate.
const PROJECT = "darna-mall-216";
const APP = "https://app.darnamall.tn/";
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const decode = value => {
  if (!value || typeof value !== "object") return value;
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decode);
  if ("mapValue" in value) return Object.fromEntries(Object.entries(value.mapValue.fields || {}).map(([key, item]) => [key, decode(item)]));
  return null;
};
const fields = doc => Object.fromEntries(Object.entries(doc?.fields || {}).map(([key, value]) => [key, decode(value)]));
const slug = (value, fallback = "produit") => String(value || "").normalize("NFKC").trim().toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 90) || fallback;
async function getDoc(path) {
  const response = await fetch("https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents/" + path);
  return response.ok ? response.json() : null;
}
function appProductUrl(storeId, store, product, owner) {
  const username = slug(owner?.username || ("boutique-" + (store?.ownerUid || storeId)));
  const storeSlug = slug(store?.store || "boutique", "boutique");
  const productSlug = slug(product?.name || "produit");
  const path = "@" + username + "/" + storeSlug + "/" + encodeURIComponent(storeId) + "/" + encodeURIComponent(product.id + "--" + productSlug);
  const url = new URL("/", APP);
  url.searchParams.set("product", path);
  return url.href;
}
function htmlPage({ name, shop, description, image, images, canonical, price, product, store }) {
  const availability = product.available === true
    ? "https://schema.org/InStock"
    : product.available === false
      ? "https://schema.org/OutOfStock"
      : undefined;
  const productJson = {
    "@context": "https://schema.org", "@type": "Product", name, description,
    image: images.length ? images : [image],
    sku: String(product.id), category: product.category || store.category || undefined,
    offers: {
      "@type": "Offer", url: canonical, priceCurrency: "TND", price: Number(price).toFixed(3),
      ...(availability ? { availability } : {}),
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: shop }
    }
  };
  const jsonLd = JSON.stringify(productJson).replace(/</g, "\\u003c");
  return '<!doctype html><html lang="fr"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(name) + ' · ' + esc(shop) + ' | DARNA MALL</title>' +
    '<meta name="description" content="' + esc(description) + '"><meta name="robots" content="index,follow,max-image-preview:large">' +
    '<link rel="canonical" href="' + esc(canonical) + '">' +
    '<meta property="og:type" content="product"><meta property="og:site_name" content="DARNA MALL">' +
    '<meta property="og:title" content="' + esc(name) + ' · ' + esc(shop) + '"><meta property="og:description" content="' + esc(description) + '">' +
    '<meta property="og:image" content="' + esc(image) + '"><meta property="og:image:secure_url" content="' + esc(image) + '"><meta property="og:url" content="' + esc(canonical) + '">' +
    '<meta property="product:price:amount" content="' + esc(price) + '"><meta property="product:price:currency" content="TND">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + esc(name) + ' · ' + esc(shop) + '">' +
    '<meta name="twitter:description" content="' + esc(description) + '"><meta name="twitter:image" content="' + esc(image) + '">' +
    '<script type="application/ld+json">' + jsonLd + '</script></head><body><main><h1>' + esc(name) + '</h1><p>' +
    esc(description) + '</p><img src="' + esc(image) + '" alt="' + esc(name) + '"><p>' + esc(price) +
    ' TND</p><a href="' + esc(canonical) + '">Voir ce produit sur DARNA MALL</a></main>' +
    '<script>location.replace(' + JSON.stringify(canonical) + ')</script></body></html>';
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    if (url.pathname === "/health") return Response.json({ service: "DARNA MALL SOCIAL PREVIEW", status: "online" });
    const imageMatch = url.pathname.match(/^\/image\/([A-Za-z0-9_-]{1,128})\/([A-Za-z0-9_-]{1,128})\/?$/);
    if (imageMatch) {
      const storeId = imageMatch[1], productId = imageMatch[2];
      const doc = await getDoc("stores/" + encodeURIComponent(storeId) + "/products/" + encodeURIComponent(productId));
      if (!doc) return new Response("Image not found", { status: 404 });
      const product = fields(doc);
      const source = String(product.imageUrl || (Array.isArray(product.images) ? product.images[0] : "") || "");
      if (!source.startsWith("https://res.cloudinary.com/")) return new Response("Image unavailable", { status: 404 });
      const upstream = await fetch(source);
      if (!upstream.ok) return new Response("Image source unavailable", { status: 502 });
      const headers = new Headers(upstream.headers);
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=300, s-maxage=900");
      headers.set("X-Content-Type-Options", "nosniff");
      return new Response(request.method === "HEAD" ? null : upstream.body, { status: 200, headers });
    }
    const match = url.pathname.match(/^\/p\/([A-Za-z0-9_-]{1,128})\/([A-Za-z0-9_-]{1,128})\/?$/);
    if (!match) return new Response("Not found", { status: 404 });
    const storeId = match[1], productId = match[2];
    const docs = await Promise.all([
      getDoc("stores/" + encodeURIComponent(storeId)),
      getDoc("stores/" + encodeURIComponent(storeId) + "/products/" + encodeURIComponent(productId))
    ]);
    if (!docs[0] || !docs[1]) return new Response("Product not found", { status: 404 });
    const store = fields(docs[0]), product = { id: productId, ...fields(docs[1]) };
    if (store.published !== true || product.available === false) return new Response("Product unavailable", { status: 404 });
    const owner = store.ownerUid ? fields(await getDoc("publicProfiles/" + encodeURIComponent(store.ownerUid))) : null;
    const name = String(product.name || "Produit DARNA MALL").slice(0, 120);
    const shop = String(store.store || "DARNA MALL").slice(0, 120);
    // Reuse this validated Cloudinary-only list for both preview markup and Product JSON-LD.
    const images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
      .filter(value => typeof value === "string" && value.startsWith("https://res.cloudinary.com/")))];
    const image = images[0] || "https://app.darnamall.tn/Logodanrnamall.webp";
    const basePrice = Number(product.price || 0), discountPrice = Number(product.discountPrice || 0);
    const price = discountPrice > 0 && discountPrice < basePrice ? discountPrice : basePrice;
    if (!Number.isFinite(price) || price <= 0) return new Response("Product price unavailable", { status: 404 });
    const description = String(product.details || ("Découvrez " + name + " chez " + shop + " sur DARNA MALL.")).replace(/\s+/g, " ").slice(0, 300);
    const canonical = appProductUrl(storeId, store, product, owner);
    const html = htmlPage({ name, shop, description, image, images, canonical, price, product, store });
    return new Response(request.method === "HEAD" ? null : html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60, s-maxage=300",
        "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin"
      }
    });
  }
};

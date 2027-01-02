const PROJECT_ID = "darna-mall-216";
const ORIGIN = "https://app.darnamall.tn";
const API = "https://firestore.googleapis.com/v1/projects/" + PROJECT_ID + "/databases/(default)/documents";

function decodeValue(value) {
  if (!value || typeof value !== "object") return value;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  if ("timestampValue" in value) return value.timestampValue;
  if ("nullValue" in value) return null;
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeValue);
  if ("mapValue" in value) return decodeFields(value.mapValue.fields || {});
  return undefined;
}
function decodeFields(fields = {}) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]));
}
function docId(document) { return String(document.name || "").split("/").pop(); }
export function slug(value, fallback = "produit") {
  const result = String(value || "").normalize("NFKC").trim().toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 90);
  return result || fallback;
}
export function usernameSlug(value, fallback = "vendeur") {
  const result = String(value || "").trim().replace(/^@/, "").toLowerCase().slice(0, 24);
  return /^[a-z0-9_]{3,24}$/.test(result) || /^vendeur-[a-z0-9]{1,16}$/.test(result) ? result : fallback;
}
export function uniqueSlug(value, stableId, used) {
  const base = slug(value), suffix = String(stableId || "item").replace(/[^a-zA-Z0-9]/g, "").slice(-7).toLowerCase() || "item";
  let candidate = base;
  if (used.has(candidate)) {
    candidate = base + "-" + suffix;
    let counter = 2;
    while (used.has(candidate)) candidate = base + "-" + suffix + "-" + counter++;
  }
  used.add(candidate);
  return candidate;
}
function escapeXml(value) {
  return String(value ?? "").replace(/[<>&"']/g, char => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char]);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
export function dateOnly(...values) {
  const dates = values.map(value => {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }).filter(Boolean);
  return dates.sort().at(-1) || "";
}
function priceOf(product) {
  const regular = Number(product.price || 0), discount = Number(product.discountPrice || 0);
  return discount > 0 && regular > 0 && discount < regular ? discount : regular;
}
export function isPublicProduct(product) {
  return Boolean(product && product.available !== false && product.published !== false &&
    product.isPublished !== false && !product.deletedAt && product.status !== "deleted" &&
    product.status !== "unpublished" && String(product.name || "").trim());
}
async function getDocument(path) {
  const response = await fetch(API + "/" + path.split("/").map(encodeURIComponent).join("/"), { headers: { accept: "application/json" } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Firestore read failed (" + response.status + ")");
  return response.json();
}
async function listDocuments(path) {
  const result = [];
  let pageToken = "";
  do {
    const url = new URL(API + "/" + path.split("/").map(encodeURIComponent).join("/"));
    url.searchParams.set("pageSize", "100");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await fetch(url, { headers: { accept: "application/json" } });
    if (!response.ok) throw new Error("Firestore list failed (" + response.status + ")");
    const data = await response.json();
    result.push(...(data.documents || []));
    pageToken = data.nextPageToken || "";
  } while (pageToken);
  return result;
}
async function listPublishedStores() {
  const result = [];
  let cursor = "";
  for (;;) {
    const structuredQuery = {
      from: [{ collectionId: "stores" }],
      where: { fieldFilter: { field: { fieldPath: "published" }, op: "EQUAL", value: { booleanValue: true } } },
      orderBy: [{ field: { fieldPath: "__name__" }, direction: "ASCENDING" }],
      limit: 1000
    };
    if (cursor) structuredQuery.startAt = { values: [{ referenceValue: cursor }], before: false };
    const response = await fetch(API + ":runQuery", {
      method: "POST",
      headers: { accept: "application/json", "content-type": "application/json" },
      body: JSON.stringify({ structuredQuery })
    });
    if (!response.ok) throw new Error("Firestore published-store query failed (" + response.status + ")");
    const rows = await response.json();
    const page = (Array.isArray(rows) ? rows : []).map(row => row.document).filter(Boolean);
    result.push(...page);
    if (page.length < 1000) break;
    const next = page[page.length - 1].name;
    if (!next || next === cursor) throw new Error("Firestore store pagination did not advance");
    cursor = next;
  }
  return result;
}
async function loadCatalogue() {
  const storeDocs = await listPublishedStores();
  const profiles = new Map(), grouped = new Map();
  for (const document of storeDocs) {
    const id = docId(document), store = { id, ...decodeFields(document.fields || {}) };
    if (store.published !== true) continue;
    const ownerUid = String(store.ownerUid || id);
    if (!profiles.has(ownerUid)) {
      const profileDoc = await getDocument("publicProfiles/" + ownerUid);
      const profile = profileDoc ? decodeFields(profileDoc.fields || {}) : {};
      profiles.set(ownerUid, { ...profile, uid: ownerUid, username: usernameSlug(profile.username,
        "vendeur-" + ownerUid.replace(/[^a-z0-9]/gi, "").slice(-8).toLowerCase()) });
    }
    if (!grouped.has(ownerUid)) grouped.set(ownerUid, []);
    grouped.get(ownerUid).push({ id, store, owner: profiles.get(ownerUid) });
  }
  const rows = [];
  for (const [ownerUid, stores] of grouped) {
    const owner = profiles.get(ownerUid), usedStoreSlugs = new Set();
    for (const item of stores) {
      const storeSlug = uniqueSlug(item.store.store || "boutique", item.id, usedStoreSlugs);
      const products = [], productDocs = await listDocuments("stores/" + item.id + "/products"), usedProductSlugs = new Set();
      for (const document of productDocs) {
        const product = { id: docId(document), ...decodeFields(document.fields || {}) };
        if (!isPublicProduct(product)) continue;
        const productSlug = uniqueSlug(product.name, product.id, usedProductSlugs);
        products.push({ product, productSlug });
      }
      rows.push({ ...item, owner, ownerUid, storeSlug, products });
    }
  }
  return rows;
}
export function productPublicUrl(username, storeSlug, productSlug) { return ORIGIN + "/@" + usernameSlug(username) + "/" + slug(storeSlug, "boutique") + "/" + slug(productSlug); }
export function redirectedUsernameUrl(input, currentUsername) {
  const target = new URL(input.toString());
  target.pathname = target.pathname.replace(/^\/@[^/]+/i, "/@" + usernameSlug(currentUsername, ""));
  return target;
}
function sitemapEntry(url, lastmod) {
  return "<url><loc>" + escapeXml(url) + "</loc>" + (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") + "</url>";
}
function imageEntries(product) {
  const images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
    .filter(value => typeof value === "string" && value.startsWith("https://res.cloudinary.com/")))];
  return images.map(image => "<image:image><image:loc>" + escapeXml(image) + "</image:loc><image:title>" +
    escapeXml(product.name || "") + "</image:title></image:image>").join("");
}
async function sitemapResponse(kind) {
  const rows = await loadCatalogue();
  const publicUrls = new Map(), productUrls = new Map();
  publicUrls.set(ORIGIN + "/", sitemapEntry(ORIGIN + "/", ""));
  publicUrls.set(ORIGIN + "/about.html", sitemapEntry(ORIGIN + "/about.html", ""));
  publicUrls.set(ORIGIN + "/privacy.html", sitemapEntry(ORIGIN + "/privacy.html", ""));
  publicUrls.set(ORIGIN + "/terms.html", sitemapEntry(ORIGIN + "/terms.html", ""));
  for (const item of rows) {
    const profileUrl = ORIGIN + "/@" + item.owner.username + "/";
    publicUrls.set(profileUrl, sitemapEntry(profileUrl, dateOnly(item.owner.updatedAt)));
    const storeUrl = profileUrl + item.storeSlug + "/";
    publicUrls.set(storeUrl, sitemapEntry(storeUrl, dateOnly(item.store.updatedAt, item.store.createdAt)));
    for (const { product, productSlug } of item.products) {
      const url = productPublicUrl(item.owner.username, item.storeSlug, productSlug);
      const lastmod = dateOnly(product.updatedAt, product.createdAt);
      productUrls.set(url, "<url><loc>" + escapeXml(url) + "</loc>" +
        (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") + imageEntries(product) + "</url>");
    }
  }
  const header = '<?xml version="1.0" encoding="UTF-8"?>\n';
  if (kind === "index") {
    return header + '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      "<sitemap><loc>" + ORIGIN + "/sitemap-public.xml</loc></sitemap>\n" +
      "<sitemap><loc>" + ORIGIN + "/sitemap-products.xml</loc></sitemap>\n</sitemapindex>\n";
  }
  if (kind === "products") {
    return header + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
      [...productUrls.values()].join("\n") + "\n</urlset>\n";
  }
  return header + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...publicUrls.values()].join("\n") + "\n</urlset>\n";
}
function shell(title, description, canonical, body, jsonLd) {
  const safeTitle = escapeHtml(title), safeDescription = escapeHtml(description), safeCanonical = escapeHtml(canonical);
  return '<!doctype html><html lang="fr" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="index,follow,max-image-preview:large"><title>' + safeTitle + '</title><meta name="description" content="' +
    safeDescription + '"><link rel="canonical" href="' + safeCanonical + '"><meta property="og:type" content="website">' +
    '<meta property="og:site_name" content="DARNA MALL"><meta property="og:title" content="' + safeTitle +
    '"><meta property="og:description" content="' + safeDescription + '"><meta property="og:url" content="' + safeCanonical +
    '"><script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + '</script>' +
    '<style>body{margin:0;background:#071b17;color:#f7f8f4;font:16px/1.7 system-ui,Arial}.wrap{max-width:960px;margin:auto;padding:24px}a{color:#d8b66a}h1{color:#d8b66a}</style></head><body><main class="wrap"><a href="' +
    ORIGIN + '/">DARNA MALL</a>' + body + '</main></body></html>';
}
function renderProfile(owner, stores, url) {
  const name = String(owner.name || owner.displayName || ("@" + owner.username));
  const description = String(owner.bio || ("Découvrez les boutiques de " + name + " sur DARNA MALL.")).slice(0, 300);
  const cards = stores.map(item => '<li><a href="' + escapeHtml(url + item.storeSlug + "/") + '">' +
    escapeHtml(item.store.store || "Boutique") + "</a></li>").join("");
  return shell(name + " (@" + owner.username + ") | DARNA MALL", description, url,
    "<h1>" + escapeHtml(name) + "</h1><p>@" + escapeHtml(owner.username) + "</p><ul>" + cards + "</ul>",
    { "@context": "https://schema.org", "@type": "ProfilePage", name, url });
}
function renderStore(item, url) {
  const store = item.store, name = String(store.store || "Boutique DARNA MALL");
  const description = String(store.description || ("Découvrez la boutique " + name + " sur DARNA MALL.")).slice(0, 300);
  const cards = item.products.map(({ product, productSlug }) => '<li><a href="' + escapeHtml(url + productSlug) + '">' +
    escapeHtml(product.name) + "</a></li>").join("");
  return shell(name + " | DARNA MALL", description, url,
    "<h1>" + escapeHtml(name) + "</h1><p>" + escapeHtml(description) + "</p><p>Boutique de <a href=\"" +
    escapeHtml(ORIGIN + "/@" + item.owner.username + "/") + "\">@" + escapeHtml(item.owner.username) + "</a></p><ul>" + cards + "</ul>",
    { "@context": "https://schema.org", "@type": "Store", name, url });
}
function renderProduct(item, product, productSlug, ratingSummary = { count: 0, value: 0 }) {
  const storeUrl = ORIGIN + "/@" + item.owner.username + "/" + item.storeSlug + "/";
  const url = productPublicUrl(item.owner.username, item.storeSlug, productSlug), name = String(product.name || "Produit DARNA MALL");
  const description = String(product.details || ("Découvrez " + name + " dans la boutique " + item.store.store + " sur DARNA MALL.")).slice(0, 300);
  const price = priceOf(product), images = [...new Set([product.imageUrl, ...(Array.isArray(product.images) ? product.images : [])]
    .filter(value => typeof value === "string" && value.startsWith("https://res.cloudinary.com/")))];
  const image = images[0] || "", brand = String(product.brand || "").trim();
  const gtin = String(product.gtin || "").replace(/\\s+/g, "");
  const gtinField = ({ 8: "gtin8", 12: "gtin12", 13: "gtin13", 14: "gtin14" })[gtin.length];
  const returnCategories = new Set(["MerchantReturnNotPermitted", "MerchantReturnFiniteReturnWindow", "MerchantReturnUnlimitedWindow", "MerchantReturnUnspecified"]);
  const returnCategory = returnCategories.has(String(product.returnPolicyCategory || "")) ? String(product.returnPolicyCategory) : "";
  const returnDays = Number(product.merchantReturnDays || 0);
  const shippingFee = Number(product.deliveryFee || 0);
  const shippingDetails = product.deliveryAvailable === true && Number.isFinite(shippingFee) && shippingFee >= 0
    ? { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: shippingFee.toFixed(3), currency: "TND" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "TN" } } : undefined;
  const hasMerchantReturnPolicy = returnCategory ? { "@type": "MerchantReturnPolicy", applicableCountry: "TN",
    returnPolicyCategory: "https://schema.org/" + returnCategory,
    ...(returnCategory === "MerchantReturnFiniteReturnWindow" && Number.isInteger(returnDays) && returnDays > 0 ? { merchantReturnDays: returnDays } : {}) } : undefined;
  const validRatingCount = Number(ratingSummary.count) || 0, validRatingValue = Number(ratingSummary.value) || 0;
  const aggregateRating = validRatingCount > 0 && validRatingValue >= 1 && validRatingValue <= 5
    ? { "@type": "AggregateRating", ratingValue: Number(validRatingValue.toFixed(1)), ratingCount: validRatingCount, bestRating: 5, worstRating: 1 } : undefined;
  const offer = price > 0 ? { "@type": "Offer", url, priceCurrency: "TND", price: price.toFixed(3),
    availability: "https://schema.org/InStock", seller: { "@type": "Organization", name: String(item.store.store || "DARNA MALL") },
    ...(shippingDetails ? { shippingDetails } : {}), ...(hasMerchantReturnPolicy ? { hasMerchantReturnPolicy } : {}) } : undefined;
  const jsonLd = { "@context": "https://schema.org", "@type": "Product", name, description, url,
    sku: String(product.id || ""), ...(images.length ? { image: images } : {}),
    ...(String(product.category || item.store.category || "").trim() ? { category: String(product.category || item.store.category).trim() } : {}),
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    ...(gtinField && new RegExp("^[0-9]{" + gtin.length + "}$").test(gtin) ? { [gtinField]: gtin } : {}),
    ...(aggregateRating ? { aggregateRating } : {}), ...(offer ? { offers: offer } : {}) };
  const appProductUrl = ORIGIN + "/?product=" + encodeURIComponent(item.id) + "&id=" + encodeURIComponent(product.id);
  const ratingMarkup = aggregateRating
    ? '<div class="product-rating"><span aria-label="' + Number(validRatingValue.toFixed(1)) + ' sur 5">' +
      "★".repeat(Math.round(validRatingValue)) + "☆".repeat(5 - Math.round(validRatingValue)) +
      '</span><strong>' + validRatingValue.toFixed(1) + '/5</strong><small>' + validRatingCount +
      ' avis vérifiés</small></div>'
    : '<p class="product-no-rating">Aucune évaluation pour le moment</p>';
  const imageMarkup = image
    ? '<div class="product-image-wrap"><img src="' + escapeHtml(image) + '" alt="' + escapeHtml(name) +
      '" loading="eager" fetchpriority="high"></div>' : "";
  const productBody = '<article class="public-product-card">' + imageMarkup +
    '<section class="product-copy"><p class="product-kicker">PRODUIT · DARNA MALL</p><h1>' + escapeHtml(name) +
    '</h1><p class="product-store">Boutique : <a href="' + escapeHtml(storeUrl) + '">' +
    escapeHtml(String(item.store.store || "Boutique DARNA MALL")) + '</a></p>' + ratingMarkup +
    '<p class="product-description">' + escapeHtml(description) + '</p>' +
    (price > 0 ? '<p class="product-price">' + price.toFixed(3) + ' <small>TND</small></p>' : "") +
    '<p class="product-availability">✓ Produit disponible sur DARNA MALL</p>' +
    '<a class="product-buy" href="' + escapeHtml(appProductUrl) + '">Acheter maintenant <span aria-hidden="true">→</span></a>' +
    '<p class="product-hint">La fiche du produit s’ouvrira dans DARNA MALL pour choisir la quantité et confirmer votre commande.</p>' +
    '<a class="product-store-link" href="' + escapeHtml(storeUrl) + '">Découvrir la boutique</a></section></article>';
  const productStyles = '<style>' +
    '.wrap{max-width:1100px!important;padding:clamp(16px,4vw,36px)!important}' +
    '.public-product-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(20px,4vw,44px);align-items:center;margin:22px auto;padding:clamp(16px,3vw,30px);border:1px solid #c9a45d66;border-radius:26px;background:linear-gradient(145deg,#123c30,#09251f 75%);box-shadow:0 24px 70px #0005}' +
    '.product-image-wrap{overflow:hidden;border-radius:20px;background:#f1f2ec;min-height:260px;display:grid;place-items:center}' +
    '.product-image-wrap img{display:block;width:100%;max-height:600px;aspect-ratio:1/1;object-fit:contain}' +
    '.product-copy{min-width:0}.product-kicker{color:#dfc17c;font-size:11px;font-weight:800;letter-spacing:.16em}.product-copy h1{margin:8px 0 12px;color:#fff;font-size:clamp(27px,4vw,42px);line-height:1.12}.product-store{color:#d9e2db}.product-store a,.product-store-link{color:#e4c77e;font-weight:700}' +
    '.product-rating{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:18px 0;color:#f1d28a}.product-rating span{font-size:21px;letter-spacing:2px}.product-rating strong{font-size:18px;color:#fff}.product-rating small,.product-no-rating{color:#d2ddd5;font-size:13px}.product-description{color:#e0e8e2;line-height:1.8;overflow-wrap:anywhere}.product-price{margin:18px 0;color:#f0d48e;font-size:clamp(30px,4vw,38px);font-weight:850}.product-price small{font-size:15px}.product-availability{color:#c7e8d2;font-size:13px;font-weight:700}' +
    '.product-buy{display:flex;align-items:center;justify-content:center;gap:12px;min-height:56px;margin-top:18px;padding:12px 20px;border-radius:15px;background:linear-gradient(135deg,#e6c879,#c59b4f);color:#173328;text-decoration:none;font-size:17px;font-weight:900;box-shadow:0 12px 28px #0003}.product-buy span{font-size:22px}.product-hint{color:#d2ddd5;font-size:12px;line-height:1.6}.product-store-link{display:inline-block;margin-top:6px}.product-no-rating{margin:18px 0}' +
    '@media(max-width:700px){.public-product-card{grid-template-columns:1fr;border-radius:20px;margin:14px auto;padding:14px;gap:16px}.product-image-wrap{min-height:180px}.product-image-wrap img{max-height:420px}.product-buy{position:sticky;bottom:12px;z-index:2}}' +
    '</style>';
  return shell(name + (price > 0 ? " | " + price.toFixed(3) + " TND" : "") + " | DARNA MALL",
    description, url, productStyles + productBody, jsonLd);
}
async function dynamicPage(url) {
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length < 1 || parts.length > 3 || !/^@[a-z0-9_]{3,24}$/i.test(parts[0])) return null;
  const username = parts[0].slice(1).toLowerCase();
  const rows = await loadCatalogue();
  const ownerRows = rows.filter(item => item.owner.username === username);
  if (!ownerRows.length) return null;
  const owner = ownerRows[0].owner, profileUrl = ORIGIN + "/@" + owner.username + "/";
  if (parts.length === 1) return renderProfile(owner, ownerRows, profileUrl);
  const storeSlug = decodeURIComponent(parts[1]);
  const item = ownerRows.find(row => row.storeSlug === storeSlug);
  if (!item) return null;
  const storeUrl = profileUrl + item.storeSlug + "/";
  if (parts.length === 2) return renderStore(item, storeUrl);
  const productSlug = decodeURIComponent(parts[2]);
  const found = item.products.find(row => row.productSlug === productSlug);
  if (!found) return null;
  let ratingSummary = { count: 0, value: 0 };
  try {
    const ratingDocs = await listDocuments("stores/" + item.id + "/products/" + found.product.id + "/ratings");
    const stars = ratingDocs.map(document => Number(decodeFields(document.fields || {}).stars))
      .filter(value => Number.isInteger(value) && value >= 1 && value <= 5);
    if (stars.length) ratingSummary = { count: stars.length, value: stars.reduce((sum, value) => sum + value, 0) / stars.length };
  } catch (error) {
    // Product pages remain available even if public rating aggregation is temporarily unavailable.
  }
  return renderProduct(item, found.product, found.productSlug, ratingSummary);
}
export function manifestPathForRequest(url) {
  const parts = url.pathname.split("/").filter(Boolean).map(part => decodeURIComponent(part));
  if (!parts.length || !/^@[a-z0-9_]{3,24}$/i.test(parts[0]) || parts.length > 3) return "";
  return parts.join("/") + "/index.html";
}
async function maybeRedirectOldUsername(url, username) {
  let uid = "";
  try {
    const reservation = await getDocument("usernames/" + username);
    uid = reservation ? String(decodeFields(reservation.fields || {}).uid || "") : "";
  } catch { /* Fall back to the last generated manifest for legacy accounts. */ }
  if (uid) {
    const profileDoc = await getDocument("publicProfiles/" + uid);
    if (profileDoc) {
      const profile = decodeFields(profileDoc.fields || {});
      const current = usernameSlug(profile.username, "");
      if (current && current !== username) {
        const target = redirectedUsernameUrl(url, current);
        return Response.redirect(target.toString(), 301);
      }
      // Same username can still have an old store or product slug in the manifest.
      // Continue below so those historical paths also receive a real HTTP 301.
    }
  }
  // Older username changes may have deleted their reservation before this fix.
  // The generated manifest retains stable owner/store/product IDs for those paths.
  try {
    const response = await fetch("https://raw.githubusercontent.com/darnamall/app.darnamall.tn/main/.darna-public-pages-manifest.json");
    if (!response.ok) return null;
    const manifest = await response.json();
    const oldPath = manifestPathForRequest(url);
    const alias = (manifest.aliases || []).find(item => item.path === oldPath);
    if (alias) {
      const current = (manifest.entries || []).find(item => item.key === alias.key);
      if (current?.url) {
        const target = new URL(current.url);
        target.search = url.search;
        return Response.redirect(target.toString(), 301);
      }
    }
    const previous = (manifest.entries || []).find(item => item.path === oldPath);
    if (!previous?.ownerUid) return null;
    const profileDoc = await getDocument("publicProfiles/" + previous.ownerUid);
    if (!profileDoc) return null;
    const profile = decodeFields(profileDoc.fields || {});
    const current = usernameSlug(profile.username, "");
    if (!current || current === username) return null;
    const target = redirectedUsernameUrl(url, current);
    return Response.redirect(target.toString(), 301);
  } catch {
    return null;
  }
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/sitemap.xml" || url.pathname === "/sitemap-public.xml" || url.pathname === "/sitemap-products.xml") {
      try {
        const kind = url.pathname === "/sitemap.xml" ? "index" : url.pathname === "/sitemap-products.xml" ? "products" : "public";
        return new Response(await sitemapResponse(kind), { status: 200, headers: {
          "content-type": "application/xml; charset=utf-8", "cache-control": "no-store, max-age=0",
          "x-content-type-options": "nosniff"
        }});
      } catch (error) {
        return new Response("Sitemap temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
      }
    }
    if (url.pathname.startsWith("/@")) {
      const match = url.pathname.match(/^\/@([a-z0-9_]{3,24})(?:\/|$)/i);
      if (match) {
        try {
          const redirect = await maybeRedirectOldUsername(url, match[1].toLowerCase());
          if (redirect) return redirect;
          const parts = url.pathname.split("/").filter(Boolean);
          if (parts.length === 3 && url.pathname.endsWith("/")) {
            const canonical = new URL(url.toString());
            canonical.pathname = canonical.pathname.replace(/\/+$/, "");
            return Response.redirect(canonical.toString(), 301);
          }
          if (parts.length === 1 && !url.pathname.endsWith("/")) {
            const canonical = new URL(url.toString());
            canonical.pathname += "/";
            return Response.redirect(canonical.toString(), 301);
          }
          if (parts.length === 2 && !url.pathname.endsWith("/")) {
            const canonical = new URL(url.toString());
            canonical.pathname += "/";
            return Response.redirect(canonical.toString(), 301);
          }
          if (parts.length === 3) {
            const html = await dynamicPage(url);
            if (html) return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }});
          }
        } catch (error) {
          return new Response("Public page temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
        }
      }
      const upstream = await fetch(request);
      if (upstream.status !== 404) return upstream;
      try {
        const html = await dynamicPage(url);
        if (html) return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }});
      } catch (error) {
        return new Response("Public page temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } });
      }
      return upstream;
    }
    return fetch(request);
  }
};

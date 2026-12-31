const ORIGIN = "https://app.darnamall.tn";
const SITEMAPS = ["/sitemap-public.xml", "/sitemap-products.xml"];

async function readSitemap(path) {
  const response = await fetch(ORIGIN + path, { cache: "no-store", redirect: "manual" });
  if (response.status !== 200) throw new Error(path + " returned HTTP " + response.status);
  if (!response.headers.get("content-type")?.includes("xml")) throw new Error(path + " did not return XML content type");
  const xml = await response.text();
  if (!xml.includes("<urlset") && !xml.includes("<sitemapindex")) throw new Error(path + " is not a sitemap document");
  return xml;
}
function locations(xml) {
  return [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map(match =>
    match[1].replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">")
      .replaceAll("&quot;", '"').replaceAll("&apos;", "'"));
}
async function mapLimit(items, limit, callback) {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      await callback(items[index]);
    }
  });
  await Promise.all(workers);
}
const indexXml = await readSitemap("/sitemap.xml");
const indexLocations = locations(indexXml);
for (const path of SITEMAPS) {
  if (!indexLocations.includes(ORIGIN + path)) throw new Error("Sitemap index is missing " + path);
}
const childXml = await Promise.all(SITEMAPS.map(readSitemap));
const pageUrls = childXml.flatMap(locations);
for (const [index, xml] of childXml.entries()) {
  const urls = locations(xml);
  if (new Set(urls).size !== urls.length) throw new Error(SITEMAPS[index] + " contains duplicate URLs");
}
if (new Set(pageUrls).size !== pageUrls.length) throw new Error("The public and product sitemaps contain duplicate URLs");
const productUrls = locations(childXml[1]);
if (productUrls.some(url => new URL(url).pathname.endsWith("/"))) throw new Error("Product URLs must not end with a slash");
await mapLimit(pageUrls, 10, async url => {
  const response = await fetch(url, { redirect: "manual", cache: "no-store" });
  if (response.status !== 200) throw new Error(url + " returned HTTP " + response.status);
});
const manifestResponse = await fetch("https://raw.githubusercontent.com/darnamall/app.darnamall.tn/main/.darna-public-pages-manifest.json", { cache: "no-store" });
if (manifestResponse.status !== 200) throw new Error("Could not read the generated public-page manifest");
const manifest = await manifestResponse.json();
const aliases = manifest.aliases || [];
const currentUrlSet = new Set(pageUrls.map(url => new URL(url).toString()));
await mapLimit(aliases, 5, async alias => {
  const oldPath = String(alias.path || "").replace(/^\/+/, "").replace(/\/index\.html$/, "");
  if (!oldPath.startsWith("@")) throw new Error("Invalid legacy path in manifest: " + alias.path);
  const oldUrl = ORIGIN + "/" + oldPath;
  const response = await fetch(oldUrl, { redirect: "manual", cache: "no-store" });
  if (response.status !== 301) throw new Error(oldUrl + " should return HTTP 301 but returned " + response.status);
  const location = response.headers.get("location");
  if (!location) throw new Error(oldUrl + " returned 301 without a Location header");
  const target = new URL(location, oldUrl).toString();
  if (!currentUrlSet.has(target)) throw new Error(oldUrl + " redirects outside the current sitemap: " + target);
});
console.log("Live SEO verification passed: " + pageUrls.length + " unique public URLs returned HTTP 200 and " + aliases.length + " legacy URLs returned HTTP 301.");

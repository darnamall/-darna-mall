// DARNA MALL Social Preview Worker
// Worker name: darna-mall-social-preview
const PROJECT="darna-mall-216";
const APP="https://app.darnamall.tn/";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=v=>v&&typeof v==="object"?(v.stringValue??v.integerValue??v.doubleValue??v.booleanValue??""):"";
async function getDoc(path){const r=await fetch("https://firestore.googleapis.com/v1/projects/"+PROJECT+"/databases/(default)/documents/"+path);return r.ok?r.json():null}
export default{async fetch(request){
 const u=new URL(request.url);
 if(request.method!=="GET"&&request.method!=="HEAD")return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});
 if(u.pathname==="/health")return Response.json({service:"DARNA MALL SOCIAL PREVIEW",status:"online"});
 const imageMatch=u.pathname.match(/^\/image\/([A-Za-z0-9_-]{1,128})\/([A-Za-z0-9_-]{1,128})\/?$/);
 if(imageMatch){
  const[,imageStoreId,imageProductId]=imageMatch;
  const imageDoc=await getDoc("stores/"+encodeURIComponent(imageStoreId)+"/products/"+encodeURIComponent(imageProductId));
  if(!imageDoc)return new Response("Image not found",{status:404});
  const imageFields=Object.fromEntries(Object.entries(imageDoc.fields||{}).map(([k,v])=>[k,val(v)]));
  const source=String(imageFields.imageUrl||"");
  if(!source.startsWith("https://res.cloudinary.com/"))return new Response("Image unavailable",{status:404});
  const upstream=await fetch(source,{redirect:"follow"});
  if(!upstream.ok)return new Response("Image source unavailable",{status:502});
  const headers=new Headers(upstream.headers);
  headers.set("Access-Control-Allow-Origin","*");
  headers.set("Access-Control-Allow-Methods","GET, HEAD, OPTIONS");
  headers.set("Cache-Control","public, max-age=300, s-maxage=900");
  headers.set("X-Content-Type-Options","nosniff");
  return new Response(request.method==="HEAD"?null:upstream.body,{status:200,headers});
 }
 const m=u.pathname.match(/^\/p\/([A-Za-z0-9_-]{1,128})\/([A-Za-z0-9_-]{1,128})\/?$/);
 if(!m)return new Response("Not found",{status:404});
 const[,sid,pid]=m,[sd,pd]=await Promise.all([getDoc("stores/"+encodeURIComponent(sid)),getDoc("stores/"+encodeURIComponent(sid)+"/products/"+encodeURIComponent(pid))]);
 if(!sd||!pd)return new Response("Product not found",{status:404});
 const store=Object.fromEntries(Object.entries(sd.fields||{}).map(([k,v])=>[k,val(v)]));
 const p=Object.fromEntries(Object.entries(pd.fields||{}).map(([k,v])=>[k,val(v)]));
 if(!(store.published===true||store.published==="true")||!(store.approved===true||store.approved==="true")||p.available===false||p.available==="false")return new Response("Product unavailable",{status:404});
 const name=String(p.name||"Produit DARNA MALL").slice(0,70),shop=String(store.store||"DARNA MALL").slice(0,70);
 const image=String(p.imageUrl||"").startsWith("https://res.cloudinary.com/")?p.imageUrl:"https://app.darnamall.tn/Icondarnamall-512.png";
 const base=Number(p.price||0),discount=Number(p.discountPrice||0),price=discount>0&&discount<base?discount:base;
 const description=(Number.isFinite(price)?price.toFixed(3)+" TND · ":"")+"Découvrez "+name+" chez "+shop+" sur DARNA MALL.";
 const app=APP+"#product="+encodeURIComponent(sid)+"&id="+encodeURIComponent(pid),canonical=u.origin+"/p/"+encodeURIComponent(sid)+"/"+encodeURIComponent(pid);
 const productSchema=JSON.stringify({"@context":"https://schema.org","@type":"Product","name":name,"image":[image],"description":description,"sku":pid,"offers":{"@type":"Offer","url":canonical,"priceCurrency":"TND","price":price.toFixed(3),"availability":"https://schema.org/InStock","seller":{"@type":"Organization","name":shop}}}).replace(/</g,"\\u003c");\n const html="<!doctype html><html lang=\\\"fr\\\"><head><meta charset=\\\"utf-8\\\"><meta name=\\\"viewport\\\" content=\\\"width=device-width,initial-scale=1\\\"><title>"+esc(name)+" · "+esc(shop)+" | DARNA MALL</title><meta name=\\\"description\\\" content=\\\""+esc(description)+"\\\"><link rel=\\\"canonical\\\" href=\\\""+esc(canonical)+"\\\"><script type=\\\"application/ld+json\\\">"+productSchema+"</script><meta property=\\\"og:type\\\" content=\\\"product\\\"><meta property=\"og:site_name\" content=\"DARNA MALL\"><meta property=\"og:title\" content=\""+esc(name+" · "+shop)+"\"><meta property=\"og:description\" content=\""+esc(description)+"\"><meta property=\"og:image\" content=\""+esc(image)+"\"><meta property=\"og:image:secure_url\" content=\""+esc(image)+"\"><meta property=\"og:image:alt\" content=\""+esc(name)+"\"><meta property=\"og:url\" content=\""+esc(canonical)+"\"><meta property=\"product:price:amount\" content=\""+esc(String(price))+"\"><meta property=\"product:price:currency\" content=\"TND\"><meta name=\"twitter:card\" content=\"summary_large_image\"><meta name=\"twitter:title\" content=\""+esc(name+" · "+shop)+"\"><meta name=\"twitter:description\" content=\""+esc(description)+"\"><meta name=\"twitter:image\" content=\""+esc(image)+"\"></head><body><a href=\""+esc(app)+"\">Ouvrir ce produit sur DARNA MALL</a><script>location.replace("+JSON.stringify(app)+")</script></body></html>";
 return new Response(request.method==="HEAD"?null:html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=60, s-maxage=300","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}});
}};
(()=>{'use strict';
const ORIGIN='https://app.darnamall.tn', $=s=>document.querySelector(s);
const HOME_TITLE=document.title,HOME_DESCRIPTION=$('meta[name="description"]')?.content||'DARNA MALL — Marketplace tunisienne',HOME_CANONICAL=$('link[rel="canonical"]')?.href||ORIGIN+'/',HOME_ROBOTS=$('meta[name="robots"]')?.content||'index,follow';
const productRatingCache=new Map();
const clean=(v,f='produit')=>String(v||'').normalize('NFKC').trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,90)||f;
function username(owner,store){const v=String(owner?.username||'').replace(/^@/,'').trim().toLowerCase();if(/^[a-z0-9_]{3,24}$/.test(v))return v;const id=String(owner?.uid||store?.ownerUid||store?.id||'local').replace(/[^a-z0-9]/gi,'').slice(-8).toLowerCase();return 'vendeur-'+(id||'local')}
function unique(v,id,used){const base=clean(v),suffix=String(id||'item').replace(/[^a-z0-9]/gi,'').slice(-7).toLowerCase()||'item';let s=base;if(used.has(s)){s=base+'-'+suffix;let n=2;while(used.has(s))s=base+'-'+suffix+'-'+n++}used.add(s);return s}
function storeSlug(id,store,stores){const list=(Array.isArray(stores)&&stores.length?stores:[store]).filter(item=>item&&item.published===true).slice().sort((a,b)=>String(a.id||'').localeCompare(String(b.id||''))),used=new Set();for(const item of list){const s=unique(item.store||'boutique',item.id||id,used);if(String(item.id||id)===String(id))return s}return clean(store?.store||'boutique')}
function productSlug(product,products){const list=(Array.isArray(products)&&products.length?products:[product]).filter(p=>p&&p.available!==false&&p.name).slice().sort((a,b)=>String(a.id||'').localeCompare(String(b.id||''))),used=new Set();for(const item of list){const s=unique(item.name,item.id,used);if(String(item.id)===String(product?.id))return s}return clean(product?.name)}
function profileUrl(uid,p){const name=String(p?.username||'').replace(/^@/,'').trim().toLowerCase(),fallback='vendeur-'+String(uid||'local').replace(/[^a-z0-9]/gi,'').slice(-8).toLowerCase();return ORIGIN+'/@'+(/^[a-z0-9_]{3,24}$/.test(name)?name:fallback)+'/'}
function storeUrl(id,store,owner,stores){return ORIGIN+'/@'+username(owner,store)+'/'+storeSlug(id,store,stores)+'/'}
function productUrl(id,store,product,owner,stores,products){return storeUrl(id,store,owner,stores)+productSlug(product,products)+'/'}
function meta(name,value,property=false){const sel=property?'meta[property="'+name+'"]':'meta[name="'+name+'"]';let el=$(sel);if(!el){el=document.createElement('meta');el.setAttribute(property?'property':'name',name);document.head.appendChild(el)}el.content=String(value||'')}
function canonical(url){let el=$('link[rel="canonical"]');if(!el){el=document.createElement('link');el.rel='canonical';document.head.appendChild(el)}el.href=url}
function setProduct(id,store,p,owner,stores,products){if(!p||p.available===false)return;const url=productUrl(id,store,p,owner,stores,products),title=p.name+' | '+(store?.store||'Boutique')+' | DARNA MALL',description=String(p.details||('Achetez '+p.name+' sur DARNA MALL.')).replace(/\s+/g,' ').slice(0,300),images=[...new Set([p.imageUrl,...(Array.isArray(p.images)?p.images:[])].filter(v=>typeof v==='string'&&v.startsWith('https://res.cloudinary.com/')))],image=images[0]||ORIGIN+'/Logodanrnamall.webp';history.replaceState(history.state,'',url);document.title=title;meta('description',description);meta('robots','index,follow,max-image-preview:large');canonical(url);meta('og:type','product',true);meta('og:title',title,true);meta('og:description',description,true);meta('og:url',url,true);meta('og:image',image,true);meta('og:site_name','DARNA MALL',true);meta('twitter:card','summary_large_image');meta('twitter:title',title);meta('twitter:description',description);meta('twitter:image',image);let ld=$('#darnaProductJsonLd');if(!ld){ld=document.createElement('script');ld.id='darnaProductJsonLd';ld.type='application/ld+json';document.head.appendChild(ld)}const price=Number(p.discountPrice||p.price||0),offer=price>0?{'@type':'Offer','url':url,'priceCurrency':'TND','price':price.toFixed(3),'availability':p.available===false?'https://schema.org/OutOfStock':'https://schema.org/InStock','seller':{'@type':'Organization','name':store?.store||'DARNA MALL'},...(p.deliveryAvailable===true?{shippingDetails:{'@type':'OfferShippingDetails','shippingRate':{'@type':'MonetaryAmount','value':Number(p.deliveryFee||0).toFixed(3),'currency':'TND'},'shippingDestination':{'@type':'DefinedRegion','addressCountry':'TN'}}}:{}),...(p.returnPolicyCategory?{hasMerchantReturnPolicy:{'@type':'MerchantReturnPolicy','applicableCountry':'TN','returnPolicyCategory':'https://schema.org/'+p.returnPolicyCategory,...(p.returnPolicyCategory==='MerchantReturnFiniteReturnWindow'&&Number(p.merchantReturnDays)>0?{merchantReturnDays:Number(p.merchantReturnDays)}:{})}}:{})}:undefined,brand=String(p.brand||'').trim(),gtin=String(p.gtin||'').replace(/\\s+/g,'');const cachedRating=productRatingCache.get(String(id)+'::'+String(p.id));const schema={'@context':'https://schema.org','@type':'Product','name':p.name,'description':description,'image':images.length?images:[image],'sku':String(p.id),'category':p.category||store?.category||undefined,...(brand?{brand:{'@type':'Brand','name':brand}}:{}),...( /^(?:[0-9]{8}|[0-9]{12,14})$/.test(gtin)?{gtin}:{}),...(cachedRating?.count>0?{aggregateRating:{'@type':'AggregateRating',ratingValue:Number(cachedRating.value).toFixed(1),ratingCount:Number(cachedRating.count),bestRating:5,worstRating:1}}:{}),offers:offer};ld.textContent=JSON.stringify(schema)}
function reset(){history.replaceState(history.state,'',ORIGIN+'/');document.title=HOME_TITLE;meta('description',HOME_DESCRIPTION);meta('robots',HOME_ROBOTS);canonical(HOME_CANONICAL);meta('og:type','website',true);meta('og:title',HOME_TITLE,true);meta('og:description',HOME_DESCRIPTION,true);meta('og:url',HOME_CANONICAL,true);meta('og:image',ORIGIN+'/Logodanrnamall.webp',true);$('#darnaProductJsonLd')?.remove()}
let opening=false;
async function openLegacy(){
 if(opening)return;
 const u=new URL(location.href),q=u.searchParams;
 let sid=q.get('product'),pid=q.get('id'),route=q.get('darna_path')||'';
 if(!route&&location.pathname!=='/')route=location.pathname;
 if(!sid&&location.hash.startsWith('#product=')){const h=new URLSearchParams(location.hash.slice(1));sid=h.get('product');pid=h.get('id')}
 if(sid&&!pid){try{const parts=decodeURIComponent(sid).split('/');if(parts.length===4&&parts[0].startsWith('@')){sid=decodeURIComponent(parts[2]);pid=decodeURIComponent(parts[3]).split('--')[0]}}catch{}}
 opening=true;
 try{
  const A=window.DarnaAuth;if(!A)return;await A.ready;
  if(sid&&pid){await window.DarnaOpenProduct?.(sid,pid);return}
  const parts=String(route||'').split('/').filter(Boolean).map(part=>{try{return decodeURIComponent(part)}catch{return part}});
  if(parts.length!==3||!parts[0].startsWith('@'))return;
  const wantedUser=parts[0].slice(1).toLowerCase(),wantedStore=parts[1],wantedProduct=parts[2];
  const stores=await A.listPublicStores();
  for(const store of stores){
   const ownerUid=store.ownerUid||store.id,owner=await A.getPublicProfile(ownerUid);
   if(username(owner,store)!==wantedUser)continue;
   const ownerStores=await A.listOwnerStores(ownerUid);
   if(storeSlug(store.id,store,ownerStores)!==wantedStore)continue;
   const products=await A.listProducts(store.id),product=products.find(item=>item.available!==false&&productSlug(item,products)===wantedProduct);
   if(product){await window.DarnaOpenProduct?.(store.id,product.id);return}
  }
  console.warn('DARNA direct product URL could not be resolved:',route);
 }catch(e){console.warn('DARNA direct product link:',e)}finally{opening=false}
}
window.DarnaProductSeoUrl=(id,s,p,o,stores,products)=>productUrl(id,s,p,o,stores,products);
window.DarnaProductSeoCanonicalUrl=(id,s,p,o,stores,products)=>productUrl(id,s,p,o,stores,products);
window.DarnaProductSeoShareUrl=(id,s,p,o,stores,products)=>productUrl(id,s,p,o,stores,products);
window.DarnaProductSeoSet=setProduct;window.DarnaProductSeoSetRating=(storeId,productId,count,value)=>{productRatingCache.set(String(storeId)+'::'+String(productId),{count:Number(count)||0,value:Number(value)||0});const node=$('#darnaProductJsonLd');if(!node)return;try{const schema=JSON.parse(node.textContent||'{}');if(schema.sku!==String(productId))return;if(Number(count)>0&&Number.isFinite(Number(value)))schema.aggregateRating={'@type':'AggregateRating',ratingValue:Number(value).toFixed(1),ratingCount:Number(count),bestRating:5,worstRating:1};else delete schema.aggregateRating;node.textContent=JSON.stringify(schema)}catch(error){console.warn('DARNA product rating schema:',error)}};window.DarnaProductSeoReset=reset;window.DarnaStoreUrl=storeUrl;window.DarnaProfileUrl=profileUrl;
window.addEventListener('darna-auth-changed',openLegacy);window.DarnaAuth?.ready?.then(openLegacy).catch(()=>{});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openLegacy,{once:true});else openLegacy();
})();
const KEY='huasuo-default-product-sku-v1';
const read=storage=>{try{return JSON.parse(storage?.getItem(KEY)||'{}');}catch{return {};}};
export function defaultSkuId(product,storage=globalThis.localStorage){return read(storage)[product?.id]??product?.defaultSkuId??null;}
export function defaultSku(product,storage=globalThis.localStorage){const id=defaultSkuId(product,storage);return product?.skus?.find(s=>String(s.id)===String(id))||null;}
export function setDefaultSku(product,skuId,storage=globalThis.localStorage){
 if(!product?.skus?.some(s=>String(s.id)===String(skuId)))throw Error('请选择该商品已有规格');
 const values=read(storage);values[product.id]=String(skuId);storage?.setItem(KEY,JSON.stringify(values));
 globalThis.window?.dispatchEvent(new Event('product-default-sku-change'));
}
export function defaultSkuPrice(product,storage=globalThis.localStorage){return defaultSku(product,storage)?.price??null;}

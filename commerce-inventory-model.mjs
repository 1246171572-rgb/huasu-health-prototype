// One quantity per physical SKU and location; sku.stock is an aggregate compatibility view.
export function syncInventory(shop){
 if(!Array.isArray(shop.inventory)){
  shop.inventory=[];
  for(const p of shop.products.filter(p=>p.kind==='physical'&&p.saleType!=='package'))for(const sku of p.skus){
   const stores=(shop.storeInventory||[]).filter(r=>r.skuId===sku.id&&Number.isSafeInteger(r.quantity)&&r.quantity>=0);const sum=stores.reduce((a,r)=>a+r.quantity,0);
   shop.inventory.push(...stores.map(r=>({id:r.id,skuId:sku.id,productId:p.id,locationId:r.storeId,quantity:r.quantity})),{id:'central-'+sku.id,skuId:sku.id,productId:p.id,locationId:'central',quantity:Math.max(0,Number(sku.stock||0)-sum)});
  }
 }
 for(const p of shop.products.filter(p=>p.kind==='physical'&&p.saleType!=='package'))for(const sku of p.skus){
  let rows=shop.inventory.filter(r=>r.skuId===sku.id);if(!rows.length){const r={id:'central-'+sku.id,skuId:sku.id,productId:p.id,locationId:'central',quantity:Number(sku.stock||0)};shop.inventory.push(r);rows=[r];}
  sku.stock=rows.reduce((n,r)=>n+r.quantity,0);
 }
 for(const r of shop.storeInventory||[]){const stock=shop.inventory.find(i=>i.skuId===r.skuId&&i.locationId===r.storeId);r.quantity=stock?.quantity||0;}
 return shop.inventory;
}
export function inventoryAvailable(shop,skuId,locationId){return syncInventory(shop).filter(r=>r.skuId===skuId&&(!locationId||r.locationId===locationId)).reduce((n,r)=>n+r.quantity,0);}
export function consumeInventory(shop,skuId,quantity,locationId){
 const rows=syncInventory(shop).filter(r=>r.skuId===skuId&&(!locationId||r.locationId===locationId));if(rows.reduce((n,r)=>n+r.quantity,0)<quantity)throw Error('所选位置库存不足');
 let remaining=quantity;for(const r of rows){const take=Math.min(remaining,r.quantity);r.quantity-=take;remaining-=take;if(!remaining)break;}syncInventory(shop);
}
export function setInventoryTotal(shop,skuId,total){
 const rows=syncInventory(shop).filter(r=>r.skuId===skuId);const before=rows.reduce((n,r)=>n+r.quantity,0);if(total>=before){let central=rows.find(r=>r.locationId==='central');if(!central){central={id:'central-'+skuId,skuId,locationId:'central',quantity:0};shop.inventory.push(central);}central.quantity+=total-before;}else consumeInventory(shop,skuId,before-total);syncInventory(shop);
}

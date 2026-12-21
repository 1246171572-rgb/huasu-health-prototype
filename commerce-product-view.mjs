import {SHOP_REFERENCE_PRODUCTS,SHOP_REFERENCE_VERSION} from './commerce-shop-snapshot.mjs';

// A read-only presentation overlay: source documents, orders and inventory remain untouched.
export function catalogProductView(product={}){
 const reference=SHOP_REFERENCE_PRODUCTS.find(row=>row.localProductId===product.id);
 if(!reference)return product.saleType==='package'?{...product,unit:product.unit||'套'}:product;
 const saved=product.catalogPresentation?.version===SHOP_REFERENCE_VERSION?product.catalogPresentation:null;
 const view={...product,name:reference.name,unit:reference.unit,coverImage:reference.coverImage,
  kind:reference.externalMedical?'virtual':'physical',medicalGrade:reference.externalMedical,
  externalOnly:reference.externalMedical,requiresHospital:reference.externalMedical,
  skus:reference.skus.map(sku=>({...sku})),catalogReference:reference,...saved};
 return view;
}
export const catalogSkuUnit=(product,sku)=>sku?.unit||product.unit||'—';
export const categoryApplies=(category,saleType)=>category.saleType===saleType;
export const catalogCategoryProducts=(shop,categoryId,saleType)=>shop.products
 .filter(product=>!product.prototypeHidden&&(product.saleType||'single')===saleType&&product.categoryId===categoryId)
 .map(catalogProductView);

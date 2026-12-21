// Split legacy shared type records once, preserving both sets of product assignments.
export function separateCatalogCategoryScopes(shop){
 const categories=shop.categories||[];
 for(const category of [...categories]){
  if(category.saleType==='package')continue;
  const legacy=category.saleType!=='single';
  category.saleType='single';
  const packages=(shop.products||[]).filter(product=>product.saleType==='package'&&product.categoryId===category.id);
  if(!legacy&&!packages.length)continue;
  const id=category.id+'-package';
  let packageCategory=categories.find(row=>row.id===id&&row.saleType==='package');
  if(!packageCategory){packageCategory={...category,id,saleType:'package'};categories.push(packageCategory);}
  for(const product of packages)product.categoryId=packageCategory.id;
 }
 return shop;
}

// Patient UI samples only. No price conversion, order routing API or business-store mutation.
const beanSamples={
 'excel-product-10':[10600,14400,18200],
 'excel-product-11':[3900,2500],
 'excel-product-12':[4600],
 'excel-product-13':[720,920,920,720],
 'excel-product-14':[520,740],
 'excel-product-15':[7200],
 'excel-product-16':[2900],
 'excel-product-17':[1350],
 'excel-product-18':[400],
 'excel-product-19':[420],
 'excel-product-20':[3200,5800],
 'excel-product-21':[160],
 'excel-product-22':[220],
 'excel-product-23':[680],
 'excel-product-24':[260],
 'excel-product-25':[160],
 pressure:[2000],sugar:[2600],lipid:[2000],uric:[2000],heart:[1600],
};
const hospitalPackageIds=new Set(['pressure','sugar','lipid','uric','heart']);
const mallSampleIds=new Set(['excel-product-10','excel-product-20']);
export const PURCHASE_CHANNEL_LABELS={local:'本商城',mall:'华溯商城',hospital:'互联网医院'};
export function getHealthBeans(product,sku){
 const id=typeof product==='string'?product:product?.id;
 const values=beanSamples[id];
 if(!values)return null;
 const index=sku&&typeof product==='object'?Math.max(0,(product.skus||[]).findIndex(item=>item.id===sku.id||item.name===sku.name)):0;
 return values[index]??values[0];
}
export function getPurchaseChannel(productOrId){
 const id=typeof productOrId==='string'?productOrId:productOrId?.id;
 if((typeof productOrId==='object'&&productOrId?.medicalGrade)||hospitalPackageIds.has(id))return 'hospital';
 return mallSampleIds.has(id)?'mall':'local';
}
function giftImage(kind){
 const drawings={
  tissue:'<rect x="66" y="94" width="148" height="72" rx="16" fill="#d9eaf4"/><path d="M99 106Q115 49 147 66Q176 60 184 106Z" fill="#fff" stroke="#d4e2e8" stroke-width="3"/><rect x="109" y="116" width="65" height="24" rx="10" fill="#84b4cc"/>',
  eggs:'<rect x="56" y="113" width="168" height="52" rx="15" fill="#c99b63"/><g fill="#fff4dd" stroke="#e7cfaa" stroke-width="3"><ellipse cx="83" cy="112" rx="21" ry="30"/><ellipse cx="122" cy="112" rx="21" ry="30"/><ellipse cx="161" cy="112" rx="21" ry="30"/><ellipse cx="200" cy="112" rx="21" ry="30"/></g><path d="M57 135H223V157Q223 166 212 166H68Q57 166 57 157Z" fill="#d6ae77"/>',
  flour:'<path d="M90 55H190L200 165H80Z" fill="#fff5dc" stroke="#e4c481" stroke-width="3"/><path d="M90 55H190V72H90Z" fill="#e7c17d"/><rect x="104" y="97" width="72" height="51" rx="20" fill="#d4a75d"/><path d="M140 108V138M128 114L140 123L153 114M128 126L140 135L153 126" fill="none" stroke="#fff4d7" stroke-width="4" stroke-linecap="round"/>',
  rice:'<path d="M89 48H191L202 166H78Z" fill="#f8faf4" stroke="#d1dfc7" stroke-width="3"/><path d="M88 49H192V70H88Z" fill="#719d63"/><rect x="98" y="90" width="84" height="62" rx="18" fill="#e0ecd4"/><g fill="#7aa467"><ellipse cx="128" cy="116" rx="6" ry="11" transform="rotate(-28 128 116)"/><ellipse cx="147" cy="110" rx="6" ry="11" transform="rotate(24 147 110)"/><ellipse cx="155" cy="133" rx="6" ry="11" transform="rotate(40 155 133)"/><ellipse cx="132" cy="137" rx="6" ry="11" transform="rotate(-35 132 137)"/></g>',
  oil:'<path d="M120 44H161V70Q182 78 182 99V161Q182 172 168 172H111Q98 172 98 161V99Q98 78 120 70Z" fill="#f3cf63" stroke="#ddb747" stroke-width="3"/><rect x="119" y="37" width="43" height="20" rx="5" fill="#68965c"/><rect x="110" y="106" width="61" height="43" rx="10" fill="#fdf5cb"/><path d="M142 113Q119 138 143 141Q164 137 142 113Z" fill="#83a76a"/><path d="M181 83Q211 75 211 107Q211 127 182 123" fill="none" stroke="#ddb747" stroke-width="10"/>',
 };
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210"><rect width="280" height="210" rx="20" fill="#f4f7ec"/><ellipse cx="140" cy="177" rx="95" ry="13" fill="#dfe7d6"/>'+drawings[kind]+'</svg>');
}
export const SHOP_REDEEM_ITEMS=[
 {id:'redeem-tissue',name:'家用抽纸',spec:'1包 · 示例',cost:20,icon:'gift-o',image:giftImage('tissue'),kind:'生活用品'},
 {id:'redeem-eggs',name:'鲜鸡蛋',spec:'6枚装 · 示例',cost:80,icon:'gift-o',image:giftImage('eggs'),kind:'生活用品'},
 {id:'redeem-flour',name:'小麦粉',spec:'1kg · 示例',cost:180,icon:'gift-o',image:giftImage('flour'),kind:'生活用品'},
 {id:'redeem-rice',name:'大米',spec:'2.5kg · 示例',cost:360,icon:'gift-o',image:giftImage('rice'),kind:'生活用品'},
 {id:'redeem-oil',name:'食用油',spec:'1.8L · 示例',cost:680,icon:'gift-o',image:giftImage('oil'),kind:'生活用品'},
];
// A purchase checklist, not a parent order. No hospital order is created here.
export const SHOP_SPLIT_SAMPLE=[
 {id:'split-local-1',productId:'excel-product-18',channel:'local',quantity:1,groupLabel:'同一单品 · 子订单1',note:'手环同一规格共2件，拆为两个本系统子订单'},
 {id:'split-local-2',productId:'excel-product-18',channel:'local',quantity:1,groupLabel:'同一单品 · 子订单2',note:'与子订单1使用同一商品和规格'},
 {id:'split-mall-1',productId:'excel-product-20',channel:'mall',quantity:1,groupLabel:'外部商城购买项',note:'前往其他商城下单，外部订单不会在这里自动生成'},
 {id:'split-hospital-1',productId:'sugar',channel:'hospital',quantity:1,groupLabel:'院方购买项',note:'医疗级服务包仅在互联网医院自己的系统下单'},
];

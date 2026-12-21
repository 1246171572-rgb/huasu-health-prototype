export const SHOP_ENTRIES=Object.freeze([
 {id:'packages',label:'健康管理包',route:'shop-category/packages',icon:'gift-o',title:'健康管理包',description:'逐个了解已有服务包，医疗级服务前往院方办理。',cta:'查看健康管理包'},
 {id:'food',label:'药食同源',route:'shop-category/food',icon:'flower-o',title:'药食同源',description:'查看已有商品、规格和下单渠道。',cta:'查看药食同源'},
 {id:'life',label:'氧源生活家',route:'shop-category/life',icon:'wap-home-o',title:'氧源生活家',description:'查看已有生活用品和家用设备。',cta:'查看氧源生活家'},
 {id:'clean',label:'皮肤清洁',route:'shop-category/clean',icon:'brush-o',title:'皮肤清洁',description:'查看已有清洁用品和规格。',cta:'查看皮肤清洁'},
 {id:'hardware',label:'智能硬件',route:'shop-category/hardware',icon:'desktop-o',title:'智能硬件',description:'查看已有设备、规格和下单渠道。',cta:'查看智能硬件'},
 {id:'cart',label:'购物车',route:'shop-cart',icon:'shopping-cart-o',title:'把想买的商品放在一起',description:'核对商品和规格，再选择要结算的项目。',cta:'查看购物车'},
 {id:'orders',label:'我的订单',route:'shop-orders',icon:'orders-o',title:'看看订单到哪一步了',description:'按状态查看已有订单和收货信息。',cta:'查看我的订单'},
 {id:'gifts',label:'积分换购',route:'points-mall/gifts',icon:'gift-o',title:'积分换购生活用品',description:'积分只用于生活用品换购，不参与商城商品支付。',cta:'去积分换购'},
]);
export const shopEntry=route=>SHOP_ENTRIES.find(item=>item.route===route);
export const isShopPage=route=>/^(?:shop-(?:category|package|product|checkout|address|pay|external|cart|orders|order|result|split)|points-mall|redeem-(?:detail|confirm|result)|redemption-records?)(?:\/|$)/.test(route);
export function resolveShopEntry(route){
 const item=shopEntry(route);if(!item)throw Error('当前商城入口不存在。');
 return {route:item.route,label:item.label,name:item.label,available:true,description:item.description+'先自然温和地回应，再提供对应卡片。仅介绍已有商品和服务，不编造订单、库存、支付或办理结果。医疗级服务只提供外部院方衔接。'};
}

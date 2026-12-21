import {plus as commonPlus,menu,introduction,catalog} from './current-scenes.mjs';
import {SHOP_ENTRIES} from '../../patient-shop-entries.mjs';
import {PATIENT_PC_SHOP_PRODUCTS} from '../../patient-shop-pc-catalogue.mjs';
import {SHOP_REDEEM_ITEMS} from '../../patient-shop-order-routing.mjs';

const page = {hash:'services', component:'PatientShopPages'};
const reviewScreens = new Set([
  'home', 'menu', 'plus', 'functions', 'chat', 'chat-voice', 'chat-attachment', 'intro',
  'chat-hardware', 'chat-hardware-category',
  ...SHOP_ENTRIES.slice(0,5).map(({id}) => 'category-' + id),
  'product-excel-product-23', 'product-excel-product-10', 'external-buy', 'external-unavailable',
  'package-sugar-dialog', 'package-sugar', 'package-hospital', 'package-hospital-notice',
  'orders', 'gifts', 'gift-redeem-tissue', 'gift-insufficient', 'gift-confirm', 'gift-result',
  'gift-records', 'gift-records-filled', 'gift-record', 'lottery', 'lottery-result',
]);
const screen = (id, title, parent, detail = {}) => ({
  ...page,
  id:'shop-' + id,
  title,
  archived:!reviewScreens.has(id),
  ...(parent && {parent:'shop-' + parent}),
  ...detail,
});
const order = id => '[data-ui-action="pi-patient-shop-purchase-' + id + '"]';
const tap = id => ({click:order(id)});
const reward = id => ({click:'[data-ui-action="pi-patient-checkin-rewards-' + id + '"]'});
const plus = commonPlus;
const intro = [];
const chat = {click:'.sh-avatar-entry'};
const dialogShown = {wait:'.van-dialog:not([style*="display: none"])'};
const category = id => 'shop-category/' + id;
const hardwareConversation = async ({findComponent}) => {
  const scene = findComponent('PatientShopScene');
  await scene.switchMode('chat');
  const time = Date.now();
  scene.messages = [
    {role:'user', text:'我想了解一下幸福舱。', time},
    {role:'assistant', text:'可以，您点开智能硬件，选幸福舱就能看到介绍和购买渠道。', route:category('hardware'), time},
  ];
};
const packages = [
  ['pressure','30天减重伴高血压服务包'],
  ['sugar','30天稳糖管理服务包'],
  ['lipid','30天减重伴高血脂服务包'],
  ['uric','30天减重伴高尿酸服务包'],
  ['heart','30天减重基础服务包'],
];
const product = id => 'shop-product/' + id;
const productCard = id => '.sh-products .sh-product:has(img[alt="' + id + '"])';
const hospital = {click:'.sh-package button',text:'查看院方入口'};
const localId = 'excel-product-23';
const mallId = 'excel-product-20';
const hardwareExample = [category('hardware'), product('excel-product-10')];
const buy = [tap('008'),tap('060')];
const add = [tap('007'),tap('060')];
const cart = [...add,tap('006')];
const open = route => ({component:'PatientShopPages',method:'open',args:[route]});
const mixedCart = [...add,open(product(mallId)),...cart];
const pickup = {click:order('010') + ' .van-radio',text:'到店自提'};
const submit = [...buy,tap('014')];
const confirm = [...submit,tap('025')];
const pending = [...submit,tap('026')];
const gifts = 'points-mall/gifts';
const tissue = [gifts,'redeem-detail/redeem-tissue'];
const giftResult = [reward('007'),reward('008')];

export const shopScreens = [
  screen('home','商城',null,{poster:'shop-home-production-20261208',expect:'健康管理包'}),
  screen('menu','AI健康管家','home',{status:'菜单弹框',actions:[plus,menu('历史对话')],expect:'发起新对话'}),
  screen('plus','商城','home',{status:'加号菜单',actions:[plus],expect:'历史对话'}),
  screen('functions','全部功能','plus',{status:'功能目录',prepare:catalog('PatientShopScene'),actions:[],expect:'查看健康管理包'}),
  screen('chat','AI健康管家','home',{status:'商城对话',actions:[chat],expect:'返回商城首页'}),
  screen('chat-voice','AI健康管家','chat',{status:'语音输入',actions:[chat,{click:'.sh-dock [aria-label="语音输入"]'}],expect:'按住 说话'}),
  screen('chat-attachment','添加资料','chat',{status:'弹框',actions:[chat,{click:'.sh-dock [aria-label="添加资料"]'}],expect:'相册'}),
  screen('chat-hardware','了解幸福舱','chat',{status:'智能硬件卡片',prepare:hardwareConversation,expect:'查看智能硬件'}),
  screen('chat-hardware-category','智能硬件','chat-hardware',{poster:'shop-category-hardware',prepare:hardwareConversation,
    actions:[{click:'.sh-mini-card button',text:'查看智能硬件'}],expect:'幸福舱'}),
  screen('intro','商城介绍','plus',{prepare:introduction('PatientShopScene'),actions:intro,expect:'服务包'}),
  ...SHOP_ENTRIES.slice(1).map(({id,label}) =>
    screen('intro-' + id,label,'intro',{status:'介绍卡片',prepare:introduction('PatientShopScene'),actions:[...intro,{click:'.care-feature-cards .van-tab',text:label}],expect:'服务包'})
  ),
  ...SHOP_ENTRIES.slice(0,5).map(({id,label}) =>
    screen('category-' + id,label,'home',{route:category(id),expect:label})
  ),
  ...packages.flatMap(([id,name]) => {
    const ask = {click:productCard(name)};
    return [
      screen('package-' + id + '-dialog',name,'category-packages',{status:'院方购买提示弹框',route:category('packages'),actions:[ask,dialogShown],expect:'前往互联网医院下单'}),
      screen('package-' + id,name,'package-' + id + '-dialog',{status:'医疗级服务包',route:[category('packages'),'shop-package/' + id],expect:'查看院方入口'}),
    ];
  }),
  screen('package-hospital','互联网医院','package-sugar',{route:[category('packages'),'shop-package/sugar'],
    actions:[hospital],expect:'需要医学判断，找真人医生'}),
  screen('package-hospital-notice','就医指引','package-hospital',{status:'院方入口弹框',route:[category('packages'),'shop-package/sugar'],
    actions:[hospital,{click:'[data-ui-action="pi-patient-preview-053"]'},dialogShown],expect:'在线院方服务暂不可用'}),
  ...PATIENT_PC_SHOP_PRODUCTS.map(item =>
    screen('product-' + item.id,item.name,'category-' + item.category,{
      route:[category(item.category),product(item.id)],expect:'下单渠道',
      poster:item.id==='excel-product-16'?'shop-product-excel-product-16-current':undefined,
    })
  ),
  screen('spec','选择规格','product-' + localId,{status:'购买规格弹框',route:product(localId),actions:[tap('008')],expect:'确认购买'}),
  screen('spec-cart','加入购物车','product-' + localId,{status:'规格弹框',route:product(localId),actions:[tap('007')],expect:'加入购物车'}),
  screen('spec-external','选择规格','product-' + mallId,{status:'外部商品弹框',route:product(mallId),actions:[tap('008')],expect:'前往华溯商城'}),
  screen('spec-alternate','选择规格','spec-external',{status:'其他规格和数量',route:product(mallId),actions:[
    tap('008'),{click:order('058') + ' .van-radio:nth-child(2)'},{click:order('059') + ' .van-stepper__plus'},
  ],expect:'前往华溯商城'}),
  screen('external-buy','外部购买指引','product-excel-product-10',{
    route:hardwareExample,poster:'shop-external-buy-hardware',actions:buy,expect:'在对应平台完成下单与支付'}),
  screen('external-unavailable','入口暂未接入','external-buy',{status:'弹框',
    route:hardwareExample,poster:'shop-external-unavailable-hardware',actions:[...buy,tap('033'),dialogShown],expect:'购买入口暂不可用'}),
  screen('cart','购物车','home',{status:'空购物车',route:'shop-cart',expect:'购物车还是空的'}),
  screen('cart-filled','购物车','spec-cart',{status:'已选商品',route:product(localId),actions:cart,expect:'本商城合计'}),
  screen('cart-unchecked','购物车','cart-filled',{status:'未勾选商品',route:product(localId),actions:[...cart,tap('038')],expect:'本商城合计'}),
  screen('cart-remove','移出购物车','cart-filled',{status:'确认弹框',route:product(localId),actions:[...cart,tap('042'),dialogShown],expect:'移出购物车'}),
  screen('cart-mixed','购物车','cart-filled',{status:'本商城及外部商品',route:product(localId),actions:mixedCart,expect:'华溯商城'}),
  screen('checkout-cart','确认订单','cart-filled',{status:'购物车结算',route:product(localId),actions:[...cart,tap('044')],expect:'收货方式'}),
  screen('checkout-mixed','确认订单','cart-mixed',{status:'本商城及外部商品',route:product(localId),actions:[...mixedCart,tap('044')],expect:'前往其他平台购买'}),
  screen('checkout','确认订单','spec',{status:'快递发货',route:product(localId),actions:buy,expect:'收货方式'}),
  screen('checkout-quantity','确认订单','checkout',{status:'多个子订单',route:product(localId),actions:[
    ...buy,{click:order('013') + ' .van-stepper__plus'},
  ],expect:'每件生成独立子订单'}),
  screen('checkout-pickup','确认订单','checkout',{status:'到店自提',route:product(localId),actions:[...buy,pickup],expect:'自提门店'}),
  screen('address','收货信息','checkout',{route:product(localId),actions:[...buy,tap('011')],expect:'保存并返回'}),
  screen('address-invalid','收货信息','address',{status:'必填校验',route:product(localId),actions:[
    ...buy,tap('011'),{fill:order('018') + ' input',value:''},tap('020'),
  ],expect:'请填写正确的11位手机号'}),
  screen('pickup-contact','自提联系人','checkout-pickup',{route:product(localId),actions:[...buy,pickup,tap('011')],expect:'保存并返回'}),
  screen('pay','支付订单','checkout',{route:product(localId),actions:submit,expect:'选择支付方式'}),
  screen('pay-alipay','支付订单','pay',{status:'支付宝',route:product(localId),actions:[...submit,tap('024')],expect:'选择支付方式'}),
  screen('pay-confirm','确认支付','pay',{status:'弹框',route:product(localId),actions:confirm,expect:'暂不支付'}),
  screen('pay-failed','支付订单','pay-confirm',{status:'支付未完成',route:product(localId),actions:[...confirm,tap('062')],expect:'支付未完成'}),
  screen('pay-result','支付结果','pay-confirm',{status:'支付成功 · 待发货',route:product(localId),actions:[...confirm,tap('061')],expect:'订单已更新为待发货'}),
  screen('pay-pickup-result','支付结果','checkout-pickup',{status:'支付成功 · 待自提',route:product(localId),actions:[
    ...buy,pickup,tap('014'),tap('025'),tap('061'),
  ],expect:'订单已更新为待自提'}),
  screen('order-pending','订单详情','pay',{status:'待支付',route:product(localId),actions:pending,expect:'订单已保留，请继续付款'}),
  screen('order-cancel','取消订单','order-pending',{status:'弹框',route:product(localId),actions:[...pending,tap('052'),dialogShown],expect:'取消后不会扣款'}),
  screen('order-cancelled','订单详情','order-cancel',{status:'已取消',route:product(localId),actions:[
    ...pending,tap('052'),{click:'.van-dialog__confirm',text:'取消订单'},
  ],expect:'订单已取消，未发生扣款'}),
  screen('orders','我的订单','home',{route:'shop-orders',expect:'HS202611030001'}),
  screen('orders-visitor','我的订单','orders',{account:'visitor',status:'访客登录提示',route:'shop-orders',expect:'登录后，查看本人的资料与安排'}),
  screen('orders-empty','我的订单','orders',{account:'no-plan',status:'暂无订单',route:'shop-orders',expect:'暂无订单'}),
  ...[
    ['pay','待支付','暂无订单'],
    ['ship','待发货','HS202611030002'],
    ['pickup','待自提','HS202611030003'],
    ['cancelled','已取消','暂无订单'],
  ].map(([id,status,expect]) => screen('orders-' + id,'我的订单','orders',{
    status,route:'shop-orders',actions:[{click:order('046') + ' .van-tab',text:status}],expect,
  })),
  ...[
    ['complete','已完成','HS202611030001','orders'],
    ['shipping','待发货','HS202611030002','orders-ship'],
    ['pickup','待自提','HS202611030003','orders-pickup'],
  ].map(([id,status,number,parent]) =>
    screen('order-' + id,'订单详情',parent,{status,route:['shop-orders','shop-order/' + number],expect:number})
  ),
  screen('order-repurchase','确认订单','order-complete',{status:'再次购买',route:['shop-orders','shop-order/HS202611030001'],actions:[tap('054')],expect:'提交订单并支付'}),
  screen('gifts','积分换购','home',{route:gifts,expect:'家用抽纸'}),
  ...SHOP_REDEEM_ITEMS.map(item =>
    screen('gift-' + item.id,item.name,'gifts',{route:[gifts,'redeem-detail/' + item.id],expect:'所需积分'})
  ),
  screen('gift-insufficient','家用抽纸','gift-redeem-tissue',{account:'no-plan',status:'积分不足',route:tissue,expect:'积分不足'}),
  screen('gift-confirm','确认积分换购','gift-redeem-tissue',{route:tissue,actions:[reward('007')],expect:'确认换购'}),
  screen('gift-result','换购结果','gift-confirm',{status:'换购成功',route:tissue,actions:giftResult,expect:'换购成功'}),
  screen('gift-records','我的换购记录','gifts',{status:'暂无记录',route:[gifts,'redemption-records'],expect:'暂无换购记录'}),
  screen('gift-records-filled','我的换购记录','gift-result',{status:'有换购记录',route:tissue,actions:[...giftResult,reward('010')],expect:'家用抽纸 · 20积分'}),
  screen('gift-record','换购记录详情','gift-records-filled',{status:'待领取',route:tissue,actions:[...giftResult,reward('010'),reward('013')],expect:'待领取'}),
  screen('lottery','幸运抽奖','gifts',{route:'points-mall/lottery',expect:'抽一次'}),
  screen('lottery-result','恭喜抽中','lottery',{status:'抽奖结果弹框',route:'points-mall/lottery',actions:[
    {component:'PatientCheckinLottery',method:'draw'},
    {component:'PatientCheckinLottery',method:'finishDraw'},
  ],expect:'恭喜抽中'}),
];

import {headerScreens} from './current-scenes.mjs';
shopScreens.push(...headerScreens('shop','services','shop-home','shop-chat'));

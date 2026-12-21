const modalScope = '#modal-root [role="dialog"]';
const click = (selector, text) => ({click: selector, ...(text ? {text} : {})});
const modal = (id, title, parent, steps, expect, transition) => ({
  id, title, parent, steps, expect, transition, scope: modalScope,
});
const operation = (kind, action, extra = '') => click(
  '[data-op-prototype="' + action + '"][data-kind="' + kind + '"]' + extra
);
const commerce = (kind, action, id) => click(
  '[data-shop-action="' + action + '"][data-kind="' + kind + '"]' + (id ? '[data-id="' + id + '"]' : '')
);
const storeAction = (kind, action, extra = '') => click(
  '[data-proto-commerce="' + action + '"][data-kind="' + kind + '"]' + extra
);
const education = action => click('[data-education-action="' + action + '"]');
const catalogue = action => click('[data-proto-admin="' + action + '"][data-type="catalogue"]');

export const operationsScreens = [
  modal('education-push-record', '教育内容推送详情', 'operations/education-push',
    [operation('education-push', 'view')], '实际推送时间', '详情'),
  modal('point-movement', '积分变动详情', 'customer-points',
    [click('[data-point-ledger="detail"][data-pid="mobile-diabetes-preview"][data-entry="points-prize-mobile-diabetes-preview"]')],
    '变动后余额', '详情'),
  modal('point-movement-source', '积分关联原记录', 'point-movement',
    [click('[data-point-ledger="source"]')], '记录类别', '查看原记录'),

  modal('education-video-add', '新增视频内容', 'operations/content/watch',
    [operation('content', 'edit', '[data-index=""]')], '视频地址', '新增内容'),
  modal('education-article-view', '图文内容详情', 'operations/content/read',
    [operation('content', 'view')], '图文正文', '详情'),
  modal('education-article-more', '更多操作', 'operations/content/read',
    [operation('content', 'more')], '预览', '更多'),
  modal('education-article-preview', '图文内容预览', 'education-article-more',
    [operation('content', 'preview')], '预览', '预览'),
  modal('education-game-view', '互动游戏配置', 'operations/content/play',
    [operation('games', 'view')], '互动内容', '详情'),
  modal('education-quiz-add', '新增互动问答内容', 'operations/content/quiz',
    [operation('content', 'edit', '[data-index=""]')], '所属活动', '新增内容'),
  modal('education-measure-add', '新增指标测量内容', 'operations/content/measure',
    [operation('content', 'edit', '[data-index=""]')], '所属活动', '新增内容'),
  modal('education-review-detail', '教育推送详情', 'operations/content/education-review',
    [education('review-view')], '推荐原因', '详情'),
  modal('education-review-form', '教育推送审核', 'operations/content/education-review',
    [education('review-open')], '审核意见', '审核'),
  modal('education-review-adjust', '调整推送内容', 'operations/content/education-review',
    [education('review-edit')], '完整内容', '调整内容'),
  modal('education-rule-detail', '个性化教育配置详情', 'operations/education-config',
    [education('rule-view')], '触发方式', '详情'),
  modal('education-rule-add', '新增个性化教育配置', 'operations/education-config',
    [click('[data-education-action="rule-edit"][data-id=""]')], '规则名称', '新增配置'),
  modal('education-type-detail', '内容类型配置详情', 'operations/content-types',
    [operation('content-types', 'view')], '类型名称', '详情'),
  modal('education-activity-detail', '活动配置详情', 'operations/content-columns',
    [operation('content-columns', 'view')], '活动名称', '详情'),
  modal('point-rule-edit', '编辑积分规则', 'operations/point-rules',
    [operation('point-rules', 'edit', '[data-index="0"]')], '计分方式', '编辑'),
  modal('point-redemption-edit', '编辑积分换购配置', 'operations/redemption-config',
    [operation('redemption-config', 'edit', '[data-index="0"]')], '所需积分', '编辑'),
  modal('point-lottery-edit', '编辑抽奖配置', 'operations/lottery',
    [operation('prizes', 'edit', '[data-index="0"]')], '中奖概率', '编辑'),

  modal('commerce-order-detail', '订单详情', 'commerce/orders',
    [commerce('order', 'view')], '购买商品明细', '详情'),
  modal('commerce-order-more', '更多操作', 'commerce/orders',
    [commerce('order', 'more')], '登记交付', '更多'),
  modal('commerce-order-delivery', '登记交付', 'commerce-order-more',
    [storeAction('order', 'delivery')], '交付数量', '登记交付'),
  modal('commerce-product-detail', '单品详情', 'commerce/products',
    [commerce('product', 'view', 'excel-product-13')], '商品规格', '详情'),
  modal('commerce-product-add', '新增单品', 'commerce/products',
    [commerce('product', 'new')], '商品规格', '新增'),
  modal('commerce-product-external', '外部入口配置', 'commerce/products',
    [click('[data-shop-action="externals"]')], '外部入口地址', '外部入口配置'),
  modal('commerce-package-detail', '套餐详情', 'commerce/packages',
    [commerce('package', 'view', 'excel0806-package-21')], '包内单品与规格', '详情'),
  modal('commerce-package-edit', '编辑套餐', 'commerce/packages',
    [commerce('package', 'edit', 'excel0806-package-21')], '添加单品', '编辑'),
  modal('commerce-category-edit', '编辑商品分类', 'commerce/categories',
    [commerce('category', 'edit')], '关联商品', '编辑'),
  modal('commerce-display-edit', '编辑商城展示配置', 'commerce/display',
    [commerce('column', 'edit')], '栏目商品', '编辑'),
  modal('commerce-stock-detail', '库存详情', 'commerce/inventory',
    [commerce('stock', 'view')], '库存数量', '详情'),
  modal('commerce-aftersale-add', '新增售后', 'commerce/aftersales',
    [commerce('aftersale', 'new')], '售后状态', '新增'),
  modal('commerce-coupon-add', '新增记录', 'commerce/coupons',
    [click('[data-shop-action="new-right"]')], '记录类型', '新增'),
  modal('commerce-coupon-config', '新增券配置', 'commerce-coupon-add',
    [click('[data-shop-action="new-selected-right"]')], '有效期', '继续'),

  modal('store-appointment-add', '新增预约', 'stores/store-a/appointments',
    [storeAction('service', 'edit', '[data-record=""]')], '预约时间', '新增预约'),
  modal('store-stock-detail', '库存详情', 'stores/store-a/appointments',
    [storeAction('stock', 'view')], '库存数量', '详情'),
  modal('store-rename', '修改门店名称', 'stores/store-a/appointments',
    [click('[data-act="pc-store-rename"][data-id="store-a"]')], '门店名称', '修改门店名称'),

  modal('device-catalogue-detail', '查看设备资料', 'device-management/config',
    [catalogue('view')], '设备说明', '查看'),
  modal('device-catalogue-add', '新增设备资料', 'device-management/config',
    [catalogue('add')], '设备名称', '新增'),
  modal('device-catalogue-edit', '编辑设备资料', 'device-management/config',
    [catalogue('edit')], '购买商品关联', '编辑'),
  ...[
    ['rings', '戒指', 'MOCK-RING-001'],
    ['watches', '手表', 'MOCK-WATCH-001'],
    ['robots', '检测机器人', 'MOCK-ROBOT-A01'],
  ].map(([kind, label, device]) => ({
    id: 'device-' + kind + '-detail',
    title: label + '实例详情',
    parent: 'device-management/' + kind,
    steps: [click('a[href="#device-management/' + kind + '/' + device + '"]')],
    expect: label + '实例详情',
    transition: '查看详情',
  })),
  modal('device-wearable-edit', '编辑戒指资料', 'device-rings-detail',
    [click('[data-pc-device-edit="MOCK-RING-001"]')], '绑定账号', '编辑资料'),
  modal('device-robot-edit', '编辑检测机器人资料', 'device-robots-detail',
    [click('[data-pc-device-edit="MOCK-ROBOT-A01"]')], '所属门店', '编辑资料'),
];

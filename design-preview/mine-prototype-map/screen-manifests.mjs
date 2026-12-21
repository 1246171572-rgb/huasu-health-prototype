export const modules = [
  {id: 'home', title: '问康', screens: () => import('./wenkang-screens.mjs').then(m => m.wenkangScreens)},
  {id: 'management', title: '养护', screens: () => import('./care-screens.mjs').then(m => m.careScreens)},
  {id: 'checkin', title: '打卡', screens: () => import('./checkin-screens.mjs').then(m => m.checkinScreens)},
  {id: 'shop', title: '商城', screens: () => import('./shop-screens.mjs').then(m => m.shopScreens)},
  {id: 'mine', title: '我的'},
];

export const mineSections = [
  {id: 'core', title: '登录与个人详细信息', screens: () => import('./core-screens.mjs').then(m => m.coreScreens)},
  {id: 'account', title: '资料、家庭与设置', screens: () => import('./account-screens.mjs').then(m => m.accountScreens)},
  {id: 'health', title: '健康功能', screens: () => import('./health-screens.mjs').then(m => m.healthScreens)},
  {id: 'services', title: '订单与服务', screens: () => import('./service-screens.mjs').then(m => m.serviceScreens)},
];

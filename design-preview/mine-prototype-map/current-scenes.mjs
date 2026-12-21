export const plus = {click:'[aria-label="打开加号菜单"]'};
export const menu = text => ({click:'.wk-plus-menu button',text});
export const introduction = scene => async ({app,findComponent}) => {
 const message={role:'assistant',text:'您可以左右切换看看，想了解哪一项，就点卡片里的入口。',productIntro:true,introduction:true};
 if(scene==='PatientCheckinScene'||scene==='PatientShopScene'){
  const state=findComponent(scene);await state.switchMode('chat');state.messages=[message];
 }else app._vnode.component.setupState.chatMessages=[message];
};
export const catalog = scene => async context => {
 await introduction(scene)(context);
 context.findComponent(scene).catalog=true;
};

export const headerScreens=(prefix,hash,home,chat)=>[
 {id:prefix+'-human',title:'联系真人管家',parent:home,hash,actions:[{click:'.module-home-contact'}],expect:'真人管家 · 企业微信'},
 {id:prefix+'-chat-plus',title:'快捷菜单',status:'AI对话',parent:chat,hash:prefix==='care'?'chat/care':prefix==='acc'?'chat/mine':hash,actions:[...(prefix==='checkin'?[{click:'.ck-avatar-entry'}]:prefix==='shop'?[{click:'.sh-avatar-entry'}]:[]),plus],expect:'历史对话'},
 {id:prefix+'-plus-history',title:'历史对话',parent:prefix+'-chat-plus',hash:prefix==='care'?'chat/care':prefix==='acc'?'chat/mine':hash,actions:[plus,menu('历史对话')],expect:'发起新对话'},
 {id:prefix+'-share',title:'分享',parent:prefix==='care'?'care-plus':prefix==='acc'?'acc-plus':prefix+'-plus',hash,actions:[plus,menu('立即分享')],expect:'复制链接'},
];

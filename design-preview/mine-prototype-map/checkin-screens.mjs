import {plus as commonPlus,menu,introduction,catalog} from './current-scenes.mjs';
import {learningItems} from '../../patient-learning-content.mjs';
import {SHOP_REDEEM_ITEMS} from '../../patient-shop-order-routing.mjs';

const page = {hash:'education', component:'PatientCheckinPages'};
const screen = (id, title, parent, detail = {}) => ({
  ...page,
  id:'checkin-' + id,
  title,
  ...(parent && {parent:'checkin-' + parent}),
  ...detail,
});
const careAction = id => '[data-ui-component="patient-preview-care"][data-ui-action="' + id + '"]';
const rewardAction = id => '[data-ui-action="pi-patient-checkin-rewards-' + id + '"]';
const plus = commonPlus;
const intro = [];
const enterChat = {click:'.ck-avatar-entry'};
const closeSignin = {click:'.ck-signin-popup .van-button',text:'知道了'};
const signinClosed = {wait:'.ck-signin-popup[style*="display: none"]'};
const historyRoute = 'checkin-history';
const oldDay = {click:'.ck-record-date[aria-label^="2026-10-25"]'};
const filters = {click:'.ck-detail .pcx-history-fields .van-collapse-item__title'};
const todayTask = id => ['checkin-today', 'checkin-detail/' + id];
const food = todayTask('food');
const questionnaire = ['checkin-welfare', 'checkin-questionnaire'];
const pointsMall = 'points-mall/gifts';
const redeem = id => [pointsMall, 'redeem-detail/' + id];
const tissue = 'redeem-tissue';
const chooseFoodPicture = {file:'.ck-detail-body .pp-upload input[type="file"]', asset:'assets/lifestyle-scenes/scene-food.png'};
const later = {click:'.ck-detail .pp-senior-task-actions button', text:'稍后做'};
const askHelp = {click:'.ck-detail .pp-senior-task-actions button', text:'请人帮我'};
const shareLearning = {click:careAction('openLearningShare')};
const libraryItems = learningItems.filter(item => ['video','article'].includes(item.kind));
const visibleLearningIds = ['salt-video','activity-article'];

export const checkinScreens = [
  screen('home','打卡',null,{status:'已登录',poster:'checkin-home-production-20261208',expect:'今日待办'}),
  screen('visitor','打卡','home',{account:'visitor',status:'未注册',expect:'登录后，查看本人的资料与安排'}),
  screen('signed-out','打卡','home',{account:'signed-out',status:'已注册未登录',expect:'登录后，查看本人的资料与安排'}),
  screen('login','登录','visitor',{account:'visitor',actions:[{click:'.ck-home button',text:'去登录'}],expect:'欢迎回来'}),
  screen('signin','今日签到成功','home',{account:'no-plan',status:'弹框',expect:'签到积分已领取'}),
  screen('no-plan','打卡','signin',{account:'no-plan',status:'暂无本人待办',actions:[closeSignin,signinClosed],expect:'暂无本人待办安排'}),
  screen('select-day','打卡','home',{status:'查看往日记录',actions:[{click:'.ck-dates button[aria-label="25日"]'}],expect:'当天打卡记录'}),
  screen('menu','AI健康管家','home',{status:'菜单弹框',actions:[plus,menu('历史对话')],expect:'发起新对话'}),
  screen('plus','打卡','home',{status:'加号菜单',actions:[plus],expect:'历史对话'}),
  screen('functions','全部功能','plus',{status:'弹框',prepare:catalog('PatientCheckinScene'),actions:[],expect:'全部功能'}),
  screen('chat','AI健康管家','home',{status:'打卡对话',actions:[enterChat],expect:'返回打卡首页'}),
  screen('chat-voice','AI健康管家','chat',{status:'语音输入',actions:[enterChat,{click:'.ck-dock [aria-label="语音输入"]'}],expect:'按住 说话'}),
  screen('chat-attachment','添加资料','chat',{status:'弹框',actions:[enterChat,{click:'.ck-dock [aria-label="添加资料"]'}],expect:'相册'}),
  screen('intro','打卡介绍','plus',{prepare:introduction('PatientCheckinScene'),actions:intro,expect:'今日待办'}),
  ...['测一测','打卡记录','积分明细','日常福利','积分换购','幸运抽奖'].map((title,index) =>
    screen('intro-' + (index + 2),title,'intro',{archived:true,status:'介绍卡片',prepare:introduction('PatientCheckinScene'),actions:[...intro,{click:'.care-feature-cards .van-tab',text:title}],expect:'今日待办'})
  ),
  screen('today','今日待办','home',{route:'checkin-today',expect:'血糖记录'}),
  screen('today-empty','今日待办','today',{account:'no-plan',status:'暂无本人待办',route:'checkin-today',expect:'暂无本人待办安排'}),
  ...[
    ['glucose','血糖记录','记一下今天的血糖','已完成'],
    ['medication','用药提醒','看看已有用药提醒','已查看'],
    ['food','饮食记录','把今天的饮食记下来','待填写'],
    ['feeling','近况记录','说说这几天的近况','待填写'],
    ['activity','活动记录','回顾本周的活动','待填写'],
    ['education','本周学习','看看管理师给您的内容','查看'],
  ].map(([id,title,expect,status]) => screen('task-' + id,title,'today',{status,route:todayTask(id),expect})),
  ...[['glucose','血糖记录'],['medication','用药提醒']].map(([id,title]) =>
    screen('record-' + id,title,'task-' + id,{status:'本次提交记录',route:todayTask(id),actions:[{click:careAction('viewSubmitted')}],expect:'打卡时间'})
  ),
  screen('record-education','本周学习','task-education',{status:'本次提交记录',route:[...todayTask('education'),historyRoute],
    actions:[{click:'.ck-record-timeline .van-cell__title > span',text:'本周学习'}],expect:'打卡时间'}),
  screen('record-food-photo','饮食记录','task-food',{status:'已选附件',route:food,actions:[chooseFoodPicture],expect:'scene-food.png'}),
  screen('record-food-preview','饮食照片','record-food-photo',{status:'图片预览弹框',route:food,actions:[
    chooseFoodPicture,{click:'.ck-detail-body .pcx-attachment img'},
  ],expect:'1 / 1'}),
  screen('record-food-confirm','核对本次记录','record-food-photo',{status:'弹框',route:food,actions:[
    chooseFoodPicture,{click:careAction('requestRecordConfirmation')},{wait:'.ck-confirm:not([class*="enter-"])'},
  ],expect:'核对本次记录'}),
  screen('task-later','稍后再做','task-food',{status:'弹框',route:food,actions:[later],expect:'这件事，稍后再做'}),
  screen('task-later-confirmed','稍后再做','task-later',{status:'已标记弹框',route:food,actions:[later,{click:'.pp-senior-sheet button',text:'稍后再做'}],expect:'已标记为稍后处理'}),
  screen('task-help','需要哪种帮助','task-food',{status:'弹框',route:food,actions:[askHelp],expect:'需要哪种帮助'}),
  screen('task-help-confirm','沟通内容准备好了','task-help',{status:'弹框',route:food,actions:[
    askHelp,{click:'.pp-senior-sheet .van-cell__title',text:'没看懂怎么做'},{click:'.pp-senior-sheet button',text:'下一步'},
  ],expect:'沟通内容准备好了'}),
  screen('history','打卡记录','home',{route:historyRoute,expect:'按年／月查记录'}),
  screen('history-selected','打卡记录','history',{status:'选择往日',route:historyRoute,actions:[oldDay],expect:'2026-10-25'}),
  ...['按月','按年','日期范围'].map((title,index) =>
    screen('history-filter-' + index,'打卡记录','history',{status:title,route:historyRoute,actions:[filters,{click:'.pcx-history-fields .van-tab',text:title}],expect:'查询记录'})
  ),
  screen('history-day','当日记录','history-selected',{route:[historyRoute,'checkin-day/2026-10-25'],expect:'当天待办与记录'}),
  screen('history-record','饮食记录','history-day',{status:'当日详情',route:[historyRoute,'checkin-day/2026-10-25','checkin-record/li-mock-past-food'],expect:'一份主食、青菜和豆腐'}),
  screen('history-empty','打卡记录','history',{account:'no-plan',status:'当天暂无记录',route:historyRoute,
    actions:[closeSignin,{click:'.ck-record-date:not([aria-current])'}],expect:'当天没有打卡记录'}),
  screen('points','积分明细','home',{route:'points-history',expect:'积分变动'}),
  screen('welfare','日常福利','home',{route:'checkin-welfare',expect:'测一测'}),
  screen('watch','看一看','welfare',{status:'视频',route:'learning-list',expect:'每天少一点盐'}),
  screen('watch-articles','看一看','watch',{status:'图文',route:'learning-list',actions:[{click:'.ck-detail .pp-task-tabs .van-tab',text:'图文'}],expect:'日常活动，量力而行'}),
  ...libraryItems.map(item => screen('learning-' + item.id,item.title,item.kind==='video'?'watch':'watch-articles',{
    archived:!visibleLearningIds.includes(item.id),route:['learning-list','learning-content/' + item.id],expect:item.title,
  })),
  screen('learning-video-claimed','每天少一点盐','learning-salt-video',{status:'已领取积分',route:'learning-content/salt-video',actions:[{click:careAction('previewVideo')}],expect:'本条积分已领取'}),
  screen('learning-share','分享科普内容','learning-activity-article',{status:'弹框',route:'learning-content/activity-article',actions:[shareLearning],expect:'微信朋友'}),
  screen('learning-share-preview','微信分享预览','learning-share',{status:'弹框',route:'learning-content/activity-article',actions:[shareLearning,{click:'.van-share-sheet__option'}],expect:'微信分享预览'}),
  screen('read','读一读','welfare',{route:'learn',expect:'看图学一点'}),
  ...[['food','吃得明白，记录更轻松'],['activity','每天动一动，量力来']].map(([id,title]) =>
    screen('lesson-' + id,title,'read',{archived:id==='activity',route:['learn','lesson/' + id],expect:title})
  ),
  screen('play','玩一玩','welfare',{route:'game-list',expect:'健康小挑战'}),
  ...[['food','看图选一选'],['activity','健康对不对']].flatMap(([id,title]) => [
    screen('game-' + id,title,'play',{archived:id==='activity',route:['game-list','game/' + id],expect:title}),
    ...['已记录','再看看已有安排'].map((status,index) =>
      screen('game-' + id + '-result-' + index,title,'game-' + id,{archived:id==='activity',status,route:['game-list','game/' + id],actions:[
        {click:'.pcx-game-options .van-radio:nth-child(' + (index + 1) + ')'},
        {click:careAction('finishGame')},
      ],expect:index?'再看看已有安排':'继续保持这个习惯'})
    ),
  ]),
  screen('questionnaire','答一答','welfare',{route:questionnaire,expect:'说说最近的情况'}),
  screen('questionnaire-confirm','核对本次记录','questionnaire',{status:'日常问卷弹框',route:questionnaire,actions:[
    {fill:'.ck-detail-body .pp-care input.van-field__control',value:'7'},{click:careAction('requestRecordConfirmation')},
  ],expect:'核对本次记录'}),
  screen('gifts','积分换购','home',{route:pointsMall,expect:'家用抽纸'}),
  ...SHOP_REDEEM_ITEMS.map(item => screen('gift-' + item.id,item.name,'gifts',{archived:item.id!==tissue,route:redeem(item.id),expect:'所需积分'})),
  screen('gift-insufficient','家用抽纸','gift-redeem-tissue',{account:'no-plan',status:'积分不足',route:redeem(tissue),expect:'积分不足'}),
  screen('gift-confirm','确认积分换购','gift-redeem-tissue',{route:redeem(tissue),actions:[{click:rewardAction('007')}],expect:'确认换购'}),
  screen('gift-result','换购结果','gift-confirm',{status:'换购成功',route:redeem(tissue),actions:[{click:rewardAction('007')},{click:rewardAction('008')}],expect:'换购成功'}),
  screen('gift-records','我的换购记录','gifts',{status:'暂无记录',route:[pointsMall,'redemption-records'],expect:'暂无换购记录'}),
  screen('gift-records-filled','我的换购记录','gift-result',{status:'有换购记录',route:redeem(tissue),actions:[
    {click:rewardAction('007')},{click:rewardAction('008')},{click:rewardAction('010')},
  ],expect:'家用抽纸 · 20积分'}),
  screen('gift-record','换购记录详情','gift-records-filled',{status:'待领取',route:redeem(tissue),actions:[
    {click:rewardAction('007')},{click:rewardAction('008')},{click:rewardAction('010')},{click:rewardAction('013')},
  ],expect:'待领取'}),
  screen('lottery','幸运抽奖','home',{route:'checkin-lottery',expect:'抽一次'}),
  screen('lottery-tab','幸运抽奖','gifts',{status:'换购页签',route:'points-mall/lottery',expect:'抽一次'}),
  screen('lottery-result','恭喜抽中','lottery',{status:'抽奖结果弹框',route:'checkin-lottery',actions:[
    {component:'PatientCheckinLottery',method:'draw'},
    {component:'PatientCheckinLottery',method:'finishDraw'},
  ],expect:'恭喜抽中'}),
];

import {headerScreens} from './current-scenes.mjs';
checkinScreens.push(...headerScreens('checkin','education','checkin-home','checkin-chat'));

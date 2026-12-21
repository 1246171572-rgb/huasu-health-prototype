// Read-only conversations for the existing patient preview account.
export const patientChatHistory = [
  {day: '今天', conversations: [
    {id: 'care-plan', module: '养护', time: '09:15', title: '今天的养护安排', messages: [
      {role: 'user', text: '今天的养护安排在哪里看？'},
      {role: 'assistant', text: '打开养护里的「执行计划」，可以按日期看当天的安排。'},
      {role: 'user', text: '那下次随访呢？'},
      {role: 'assistant', text: '在同一页选「随访计划」，就能查看下次随访安排。'},
    ]},
    {id: 'checkin-history', module: '打卡', time: '08:40', title: '找昨天的打卡记录', messages: [
      {role: 'user', text: '我想看看昨天打过哪些卡。'},
      {role: 'assistant', text: '在打卡页点「按年／月查记录」，再选昨天的日期，就能看到当天的记录。'},
    ]},
  ]},
  {day: '昨天', conversations: [
    {id: 'wenkang-report', module: '问康', time: '16:20', title: '上传体检报告', messages: [
      {role: 'user', text: '体检报告在手机相册里，可以上传吗？'},
      {role: 'assistant', text: '可以。在问康点「上传报告」，再选「从相册选择」。'},
      {role: 'user', text: '纸质报告也能拍照吗？'},
      {role: 'assistant', text: '可以，在同一处选「拍照上传」就行。'},
    ]},
    {id: 'shop-orders', module: '商城', time: '10:05', title: '查看买过的商品', messages: [
      {role: 'user', text: '上次买的东西，去哪里看订单？'},
      {role: 'assistant', text: '打开商城，点「订单」就能查看。也可以从「我的」进入「我的订单」。'},
    ]},
  ]},
  {day: '前天', conversations: [
    {id: 'mine-archive', module: '我的', time: '14:30', title: '我的健康档案在哪里', messages: [
      {role: 'user', text: '我想看看自己的健康档案。'},
      {role: 'assistant', text: '在「我的」点「我的档案」，可以查看已推送给您的档案。'},
    ]},
  ]},
];

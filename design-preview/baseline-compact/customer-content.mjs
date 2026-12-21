import layout from './customer-layout.mjs';
export {layout};
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Fictional UI samples. These values do not come from a customer's records.
export const person={name:'陈安宁',code:'632518',manager:'王健宁',phone:'138****6789',sex:'女',age:'66岁',birthday:'1960-05-08',contact:'陈晓棠',contactPhone:'139****2468'};
const identity=[['性别',person.sex],['出生日期',person.birthday],['年龄',person.age],['身份证号','—'],['本人电话',person.phone],['联系人姓名',person.contact],['联系人电话',person.contactPhone],['常住类型','—'],['现住址','—'],['户籍地址','—'],['服务档位','—'],['管理阶段','—']];
const tags=['偏好图文','需要打卡提醒','希望电话沟通','需要家属协助','持续打卡','主动提问'];
export function identityHtml(){return `<div class="identity-title"><span class="identity-avatar">陈</span><div><h1>${person.name}</h1><p><span>客户编号：${person.code}</span><span>负责健康管家：${person.manager}</span></p></div><span class="identity-state">未入组</span><button type="button" data-dialog="clients">‹ 客户列表</button></div><dl class="identity-grid">${identity.map(([label,value])=>`<div class="identity-item"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><div class="identity-tags"><label for="customer-tag-search">客户标签</label><input id="customer-tag-search" placeholder="搜索客户标签" type="search"><div id="identity-tags">${tags.slice(0,3).map(tag=>`<span class="page-kind">${tag}</span>`).join('')}</div><button type="button" class="record-button" id="more-tags">更多</button></div><div class="identity-context"><span>管理周期：—</span><span id="identity-directions">管理方向：—</span></div>`;}
export function tagsHtml(query='',expanded=false){return tags.filter(tag=>tag.includes(query)).slice(0,expanded?tags.length:3).map(tag=>`<span class="page-kind">${tag}</span>`).join('');}

const rowData={
 'framework/reports':[['1','年度健康资料','体检资料','2026-11-20 09:30','详情'],['2','家庭测量记录','测量记录','2026-11-22 08:00','详情'],['3','生活方式问卷','问卷资料','2026-11-23 10:00','详情']],
 'framework/execution':[['第1天','2026-11-23','08:00','家庭测量与记录','血压、心率','自主记录','待完成','指标记录'],['第1天','2026-11-23','12:00','记录本次用餐情况','用餐记录','自主打卡','已完成','生活方式'],['第1天','2026-11-23','21:00','记录当天活动与作息','活动、睡眠','自主打卡','待完成','生活方式']],
 'framework/medication':[['1','第1天','2026-11-23','08:00','已有用药记录','按已有安排','未记录'],['2','第1天','2026-11-23','18:00','已有用药记录','按已有安排','未记录']],
 'framework/checkins':[['1','2026-11-23 08:10','健康记录','指标记录','家庭测量','已记录','1份附件','5','详情'],['2','2026-11-23 12:30','生活方式','饮食记录','午餐记录','已完成','1张照片','5','详情']],
 'framework/followups':[['1','2026-11-24 09:00','生活方式跟进','当前方案','生活干预','饮食与活动完成情况',person.manager,'待跟进','详情'],['2','2026-11-26 10:00','睡眠记录回访','当前方案','持续监测和本档随访','作息与睡眠记录',person.manager,'待跟进','详情']],
 'assessment':[['1','首次评估','—','2026-11-01 至 2026-11-23','2026-11-23','待确认','未交付','详情'],['2','阶段评估','—','2026-11-01 至 2026-11-15','2026-11-15','已确认','已查看','详情']],
 'framework/offline':[['1','到店预约','健康资料采集','2026-11-24 09:00','—','A门店',person.manager,'待到店','详情'],['2','服务核销','非医疗健康教育','2026-11-20 14:00','2026-11-20 14:05','A门店',person.manager,'已完成','详情']],
 'framework/devices':[['1','2026-11-23 08:00','家庭血压记录','家庭设备','已记录','详情'],['2','2026-11-22 10:00','体重记录','门店设备','已记录','详情']],
 'framework/points':[['1','2026-11-23 12:30','收入','行为积分','自主打卡','完成午餐记录','5','—','125','详情'],['2','2026-11-23 08:10','收入','行为积分','指标记录','完成家庭测量','5','—','120','详情']],
 'orders':[['1','购买记录','D20261123001','健康教育课程','2026-11-23','已完成','商城','非医疗健康教育服务','详情'],['2','预约记录','Y20261124001','到店资料采集','2026-11-24','待到店','A门店','到店时间09:00','详情']],
 'framework/rights':[['1','健康教育课程','非医疗服务','2026-11-23','6','1','5','详情'],['2','生活方式支持','非医疗服务','2026-11-23','4','0','4','详情']],
 'framework/team':[['1',person.manager,'健康管理师','资料核对与服务协调','09:00—18:00','平台消息','显示','详情'],['2','林知夏','营养师','非医疗营养与生活方式支持','09:00—18:00','平台消息','显示','详情'],['3','周予安','心理咨询师','非医疗心理支持','按预约安排','平台消息','显示','详情']],
 'framework/favorites':[['1','2026-11-23 10:30','健康教育','如何记录每日活动','详情'],['2','2026-11-22 15:00','生活方式','保持规律作息','详情']],
};
const clean=value=>value.replace(/↕/g,'').trim();
export function relatedPage(key,query=''){
 const page=layout.pages.find(page=>page.key===key);if(!page)return '';
 if(key==='framework/family')return familyHtml(page);
 const columns=(page.tables[0]?.columns||[]).map(clean),rows=(rowData[key]||[]).filter(row=>row.join(' ').includes(query));
 return `<section class="section"><div class="client-record-heading"><h2>${e(page.headings[0]||page.label)}</h2></div><div class="client-record-filters"><label for="record-search">查找记录</label><input id="record-search" type="search" placeholder="输入关键字" value="${e(query)}"></div><div class="table-scroll"><table class="definition-table record-table"><thead><tr>${columns.map(label=>`<th>${e(label)}</th>`).join('')}</tr></thead><tbody>${rows.map((row,index)=>`<tr>${columns.map((column,col)=>`<td>${column==='操作'?`<button type="button" class="record-button" data-record-detail="${key}" data-record-index="${(rowData[key]||[]).indexOf(row)}">详情</button>`:e(row[col]??'—')}</td>`).join('')}</tr>`).join('')||`<tr><td class="table-empty" colspan="${columns.length}">暂无符合条件的记录</td></tr>`}</tbody></table></div><div class="record-pagination"><span>共 ${rows.length} 条记录</span><span class="page-kind">1</span></div></section>`;
}
function familyHtml(page){
 const content={家庭成员:'本人、家属，共同参与家庭安排。',家庭联合简报:'本周已完成2项共同安排。',共同安排:'周末一起散步，保持日常活动。',鼓励接龙:'一起坚持，慢慢养成习惯。',温暖相册:'家庭公共相册',家属体验券:'健康教育体验券 · 待使用',家庭邀请:'邀请家属参与共同安排',分享范围与本人报告:'由本人决定分享范围'};
 return `<section class="section"><h2>家庭陪伴</h2></section>${page.headings.filter(title=>title!=='家庭陪伴').map(title=>`<section class="section"><div class="client-record-heading"><h2>${e(title)}</h2><button class="record-button" type="button" data-family-detail="${e(title)}">查看</button></div><p>${e(content[title]||'家庭公共内容')}</p></section>`).join('')}`;
}
export function recordDetail(key,index){const page=layout.pages.find(page=>page.key===key),columns=(page?.tables[0]?.columns||[]).map(clean),row=rowData[key]?.[index]||[];return {title:page?.label+'详情',html:`<table class="answers"><tbody>${columns.filter(label=>label!=='操作').map((label,i)=>`<tr><th>${e(label)}</th><td>${e(row[i]??'—')}</td></tr>`).join('')}</tbody></table>`};}
export function dialogContent(kind){
 const content={
 clients:{title:'客户列表',html:`<table class="answers"><tbody><tr><th>姓名</th><td>${person.name}</td></tr><tr><th>客户编号</th><td>${person.code}</td></tr><tr><th>负责健康管家</th><td>${person.manager}</td></tr></tbody></table>`},
 };return content[kind];
}

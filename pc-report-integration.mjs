import {authorizedPatients} from './workflows.mjs?v=20261028c';
import {integrationReportRows,reportDocumentHtml} from './report-integration-data.mjs';
import {e,field,form} from './ui.mjs?v=20261028c';

const names={robot:'机器人检测报告',tongue:'舌诊报告',other:'其他检测报告'};
const routes={robot:'execution/detections/robots',tongue:'execution/detections/tongue',other:'reports'};
const base=kind=>routes[kind]+'?view=original';

export function renderPcReportIntegration(route,role){
 const [path,query='']=route.split('?'),q=new URLSearchParams(query);
 const routeKind=Object.keys(routes).find(kind=>kind!=='other'&&routes[kind]===path);
 if((!routeKind&&path!=='reports')||!['original',''].includes(q.get('view')||''))return null;
 const kind=routeKind||q.get('reportType')||'other';if(!names[kind])return null;
 const all=integrationReportRows(authorizedPatients(role)).filter(r=>r.kind===kind);
 if(q.has('reportId')){
  const r=all.find(r=>r.id===q.get('reportId')&&r.customerId===q.get('customerId'));
  return '<div class="pc-title"><h1>'+names[kind]+'</h1><a class="btn secondary" href="#'+base(kind)+'">返回报告列表</a></div>'+(r?'<section class="card">'+(r.pdf?'<a class="btn secondary" href="'+e(r.pdf)+'" target="_blank" rel="noopener">打开完整PDF</a>':'')+reportDocumentHtml(r)+'</section>':'<section class="card">未找到可查看的报告。</section>');
 }
 const rows=all.filter(r=>(!q.get('search')||(r.customerName+' '+r.name).includes(q.get('search')))&&(!q.get('from')||r.date.slice(0,10)>=q.get('from'))&&(!q.get('to')||r.date.slice(0,10)<=q.get('to')));
 return '<div class="pc-title"><h1>'+names[kind]+'</h1></div>'+form('a-report-filter','<input type="hidden" name="reportType" value="'+kind+'"><div class="mgmt-filter-grid">'+field('客户／报告名称','search',q.get('search')||'')+field('开始日期','from',q.get('from')||'','date')+field('结束日期','to',q.get('to')||'','date')+'<button class="btn primary">查询</button><a class="btn secondary" href="#'+base(kind)+'">重置</a></div>','','class="pc-list-filters pc-smart-report-filters"')+
 '<section class="card pc-list-section"><div class="pc-list-toolbar"><h3>'+names[kind]+'列表</h3><span>共 '+rows.length+' 份</span></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="reports-'+kind+'" data-ui-detail data-ui-no-filters data-ui-customer-columns><thead><tr><th>客户姓名</th><th>报告名称</th><th>报告日期</th><th>来源</th><th data-ui-operation>操作</th></tr></thead><tbody>'+rows.map(r=>'<tr data-row-key="'+e(r.customerId+'|'+r.id)+'" data-ui-customer-id="'+e(r.customerId)+'"><td>'+e(r.customerName)+'</td><td>'+e(r.name)+'</td><td>'+e(r.date)+'</td><td>'+e(r.source)+'</td><td data-ui-operation><a class="text-button" href="#'+base(kind)+'&reportId='+encodeURIComponent(r.id)+'&customerId='+encodeURIComponent(r.customerId)+'">查看报告</a></td></tr>').join('')+(rows.length?'':'<tr><td colspan="5">暂无符合条件的报告</td></tr>')+'</tbody></table></div></section>';
}

export function pcReportForm(name,v){
 if(name!=='a-report-filter')return false;
 const kind=Object.hasOwn(routes,v.reportType)?v.reportType:'other';
 const q=new URLSearchParams({view:'original'});
 for(const key of ['reportType','search','from','to'])if(v[key]&&!(key==='reportType'&&v[key]==='other'))q.set(key,v[key]);
 location.hash=routes[kind]+'?'+q;return true;
}

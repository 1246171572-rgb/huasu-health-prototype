export const reportDay=value=>String(value||'').slice(0,10).replaceAll('/','-');

export function filterReportRange(rows,range,today){
 if(range==='latest'){
  const seen=new Set();
  return rows.filter(row=>{const kind=[row.category,row.type||row.kind||row.name||''].join(':');if(seen.has(kind))return false;seen.add(kind);return true;});
 }
 if(!['7','30','90','180','365'].includes(String(range)))return rows;
 const end=Date.parse(today+'T00:00:00Z'),start=end-(Number(range)-1)*86400000;
 return rows.filter(row=>{const date=Date.parse(reportDay(row.date||row.end)+'T00:00:00Z');return date>=start&&date<=end;});
}

export function dailyExecutionReports(plan,ratings,today){
 if(!plan)return [];
 const start=Date.parse(reportDay(plan.start)+'T00:00:00Z');
 const schedule=plan.plans?.find(row=>row.title==='执行计划')?.schedule||[];
 const dates=new Map();
 for(const row of schedule){
  const date=reportDay(row.date)||(Number.isFinite(start)&&Number.isFinite(row.day)?new Date(start+(row.day-1)*86400000).toISOString().slice(0,10):'');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>=today)continue;
  dates.set(date,Math.round((Date.parse(date+'T00:00:00Z')-start)/86400000)+1);
 }
 return [...dates].map(([date,day])=>{
  const rating=ratings[date]||plan.executionAssessments?.find(row=>row.day===day);
  const evaluation=rating?.label||'暂无执行评价记录';
  return {id:'daily-'+date,category:'daily',name:'健康日报',date,start:date,end:date,evaluation,summary:rating?.description||rating?.comment||evaluation};
 });
}

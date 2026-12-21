// Read-only execution presentation. No score calculation or writes to health reports.
export function carePeriod(plan,now=new Date()){
 if(!plan)return null;
 const start=Date.parse(String(plan.start||'').slice(0,10)+'T00:00:00Z');
 const end=Date.parse(String(plan.end||'').slice(0,10)+'T00:00:00Z');
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<start)return null;
 const duration=Math.round((end-start)/86400000)+1;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 const elapsed=Math.floor((Date.parse(today+'T00:00:00Z')-start)/86400000)+1;
 const currentDay=Math.max(0,Math.min(duration,Number.isFinite(plan.currentDay)?plan.currentDay:elapsed));
 return {start,duration,currentDay,remaining:duration-currentDay};
}

export function careExecutionProgress(plan,now=new Date()){
 const period=carePeriod(plan,now);
 if(!period)return {period:null,assessments:[],current:null};
 const schedule=plan.plans?.find(item=>item.title==='执行计划')?.schedule||[];
 const scheduled=day=>schedule.some(row=>row.day===day||(!Number.isFinite(row.day)&&row.date===new Date(period.start+(day-1)*86400000).toISOString().slice(0,10)));
 const assessments=(plan.executionAssessments||[]).filter(row=>row.day>=1&&row.day<=period.currentDay&&scheduled(row.day));
 return {period,assessments,current:scheduled(period.currentDay)?assessments.find(row=>row.day===period.currentDay)||null:null};
}

export function careProgressImage({duration,currentDay,assessments}){
 if(!(duration>0))return null;
 const rows=assessments.filter(row=>Number.isFinite(row.day)&&Number.isFinite(row.level)&&row.label&&row.day>=1&&row.day<=currentDay&&row.day<=duration).sort((a,b)=>a.day-b.day);
 if(!rows.length)return null;
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
 const points=rows.map(row=>({...row,x:20+320*row.day/duration,y:94-18*row.level}));
 const latest=points.at(-1);
 const curve=points.reduce((path,point,index)=>{
  if(!index)return `M${point.x} ${point.y}`;
  const previous=points[index-1],middle=(previous.x+point.x)/2;
  return path+`C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
 },'');
 const ratings=[],days=[];
 const placeLabel=(labels,text,x,y,step)=>{
  const halfWidth=[...text].reduce((width,char)=>width+(/[0-9]/.test(char)?5:8),0);
  x=Math.max(8+halfWidth,Math.min(352-halfWidth,x));
  while(labels.some(label=>Math.abs(label.y-y)<18&&Math.abs(label.x-x)<label.halfWidth+halfWidth+4))y+=step;
  labels.push({x,y,halfWidth});
  return {x,y};
 };
 const labels=points.map(point=>{
  const rating=placeLabel(ratings,point.label,point.x,point.y-14,-18);
  const day=placeLabel(days,`第${point.day}天`,point.x,113,18);
  return `<circle cx="${point.x}" cy="${point.y}" r="4.5" fill="white" stroke="#0083E6" stroke-width="2"/><text x="${rating.x}" y="${rating.y}" text-anchor="middle" font-weight="600">${escape(point.label)}</text><text x="${day.x}" y="${day.y}" text-anchor="middle" fill="#5271a0">第${point.day}天</text>`;
 }).join('');
 const future=latest.day<duration?`<path d="M${latest.x} ${latest.y}H340" stroke="#c3ccd5" stroke-width="2.5" stroke-linecap="round"/>`:'';
 const marker=`<path d="M${latest.x} ${latest.y+7}V92" stroke="#d1e3f2"/>`;
 const top=Math.min(0,Math.min(...ratings.map(label=>label.y))-20);
 const axisLabelY=Math.max(140,Math.max(...days.map(label=>label.y))+22);
 const height=axisLabelY+6-top;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${height}" viewBox="0 ${top} 360 ${height}"><g font-family="PingFang SC,Microsoft YaHei,sans-serif" font-size="16" fill="#10265f">${future}<path d="${curve}" stroke="#0083E6" stroke-width="3" fill="none" stroke-linecap="round"/>${marker}${labels}<path d="M20 92H340M20 92V98M340 92V98" stroke="#b8cce0" fill="none"/><text x="20" y="${axisLabelY}" fill="#5271a0">0天</text><text x="340" y="${axisLabelY}" text-anchor="end" fill="#5271a0">${duration}天</text></g></svg>`;
 return {src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt:`方案进展，当前第${currentDay}天，共${duration}天。`+rows.map(row=>`第${row.day}天${row.label}`).join('，')+'。灰线表示尚未形成的执行评价。'};
}

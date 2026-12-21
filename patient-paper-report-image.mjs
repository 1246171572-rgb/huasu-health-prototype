import {comparablePaperMetrics} from './patient-paper-report-data.mjs';

// Draw report data as a printable PNG. Each image owns its historical snapshot.
export function renderPaperReport(report,previous,comparisonText=''){
 const canvas=document.createElement('canvas'),width=1200,pad=54;
 canvas.width=width;canvas.height=12000;
 const c=canvas.getContext('2d'),ink='#10265f',blue='#dcefff',line='#a6bed8';
 c.fillStyle='white';c.fillRect(0,0,width,canvas.height);
 let y=pad;
 const font=(size=23,bold=false)=>{c.font=(bold?'600 ':'')+size+'px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';c.fillStyle=ink;};
 const wrap=(value,maxWidth,size=23)=>{
  font(size);const result=[];
  for(const paragraph of String(value??'未提供').split('\n')){
   let row='';
   for(const char of paragraph){if(row&&c.measureText(row+char).width>maxWidth){result.push(row);row=char;}else row+=char;}
   result.push(row);
  }
  return result;
 };
 const drawLines=(lines,x,top,size=23,bold=false)=>{
  font(size,bold);lines.forEach((row,i)=>c.fillText(row,x,top+i*(size+11)));
 };
 const heading=(title,major=false)=>{
  y+=major?22:15;
  if(major){c.fillStyle=blue;c.fillRect(pad,y,width-pad*2,48);}
  font(major?29:25,true);c.fillText(title,pad+(major?14:0),y+(major?33:28));y+=major?61:41;
 };
 const table=(headers,rows,ratios)=>{
  const widths=ratios.map(r=>r*(width-pad*2));
  const drawRow=(cells,header=false)=>{
   const lines=cells.map((value,i)=>wrap(value,widths[i]-24,header?23:22));
   const height=Math.max(...lines.map(row=>row.length),1)*33+20;
   let x=pad;
   cells.forEach((value,i)=>{
    c.fillStyle=header?blue:'white';c.fillRect(x,y,widths[i],height);
    c.strokeStyle=line;c.lineWidth=1;c.strokeRect(x,y,widths[i],height);
    drawLines(lines[i],x+12,y+32,header?23:22,header);x+=widths[i];
   });y+=height;
  };
  drawRow(headers,true);rows.forEach(row=>drawRow(row));
 };
 const note=value=>{
  const lines=wrap(value,width-pad*2-32,23);
  const height=lines.length*34+27;
  c.fillStyle='#f2f8ff';c.fillRect(pad,y,width-pad*2,height);
  drawLines(lines,pad+16,y+32);y+=height;
 };
 font(44,true);c.textAlign='center';c.fillText(previous?'健康管理评分对比报告':'健康管理评分报告',width/2,y+44);
 y+=84;font(27,true);c.fillText(report.direction,width/2,y);c.textAlign='left';y+=43;
 font(22);c.fillText([report.name,report.sex,report.age?report.age+'岁':''].filter(Boolean).join('　'),pad,y);
 c.textAlign='right';c.fillText(previous?'报告A '+previous.date+'　报告B '+report.date:'评估日期 '+report.date,width-pad,y);c.textAlign='left';y+=22;

 heading('一、健康资料',true);
 if(previous)table(['项目','报告A','报告B'],report.health.map(([label,value],i)=>[label,previous.health[i]?.[1]||'未提供',value]),[.23,.385,.385]);
 else table(['项目','资料摘要'],report.health,[.25,.75]);
 heading('二、评估报告',true);
 heading('1. 健康评分');
 if(previous){
  const difference=typeof previous.score==='number'&&typeof report.score==='number'?Math.round((report.score-previous.score)*10)/10:null;
  table(['报告A','报告B','分差','变化方向'],[[previous.score??'未提供',report.score??'未提供',difference===null?'未提供':difference,difference===null?'资料不足':difference===0?'持平':difference>0?'上升':'下降']],[.25,.25,.25,.25]);
 }else{
  c.fillStyle=blue;c.fillRect(pad,y,width-pad*2,110);font(52,true);c.fillText(report.score==null?'—':report.score+'分',pad+24,y+68);
  drawLines(wrap('评分等级：'+report.grade,width-pad*2-220,24),pad+210,y+37,24,true);
  y+=125;note('评分解读：'+report.scoreBasis);
 }
 heading('2. 核心指标'+(previous?'比对':''));
 if(previous){
  const metrics=comparablePaperMetrics(previous,report);
  table(['核心指标','报告A','报告B','变化','单位'],metrics.length?metrics.map(row=>[row.label,row.a,row.b,row.change,row.unit]):[['暂无共同指标','—','—','名称及单位一致时比对','—']],[.28,.16,.16,.22,.18]);
 }else table(['核心指标','本次结果','单位','关注情况','指标解读'],
  report.metrics.length?report.metrics.map(row=>[row.label,row.value,row.unit,row.status,row.interpretation]):[['未提供检测数据','—','—','待补充','补充已有检测资料后再回顾']],[.22,.13,.15,.2,.3]);
 heading('3. 评分解读'+(previous?'对比':''));
 if(previous)table(['评估维度','报告A','报告B'],report.interpretations.map(([label,value],i)=>[label,previous.interpretations[i]?.[1]||'未提供',value]),[.22,.39,.39]);
 else table(['评估维度','解读'],report.interpretations,[.25,.75]);
 heading('4. 健康风险提示');
 if(previous)table(['报告','关注程度','关注事项','提示'],[
  ...previous.risks.map(row=>['报告A',...row]),...report.risks.map(row=>['报告B',...row]),
 ].length?[...previous.risks.map(row=>['报告A',...row]),...report.risks.map(row=>['报告B',...row])]:[['—','未提供','暂无风险提示记录','结合已有资料回顾']],[.13,.16,.43,.28]);
 else table(['关注程度','关注事项','提示'],report.risks.length?report.risks:[['未提供','暂无风险提示记录','结合已有资料回顾']],[.2,.5,.3]);
 heading('5. 评估结论'+(previous?'与变化':''));
 note(previous?comparisonText||'报告A：'+previous.conclusion+'\n报告B：'+report.conclusion:report.conclusion);
 heading('三、养护方案',true);
 if(previous)table(['建议类别','报告A养护建议','报告B养护建议'],report.advice.map(([label,value],i)=>[label,previous.advice[i]?.[1]||'未提供',value]),[.2,.4,.4]);
 else table(['建议类别','本期重点'],report.advice,[.25,.75]);
 heading('总结论与优先行动');
 if(previous)table(['行动重点','报告A','报告B'],report.actions.map(([label,value],i)=>[label,previous.actions[i]?.[1]||'未提供',value]),[.24,.38,.38]);
 else table(['行动重点','具体安排'],report.actions,[.25,.75]);
 y+=pad;
 const output=document.createElement('canvas');output.width=width;output.height=y;
 output.getContext('2d').drawImage(canvas,0,0,width,y,0,0,width,y);
 return output.toDataURL('image/png');
}

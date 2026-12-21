import {TODAY,load} from './store.mjs';
import {e,btn,icon,field,check,form,mutate,modal,closeModal,toast} from './ui.mjs?v=20261028c';
const nav=(label,route,style='secondary')=>btn(label,'p-nav',style+' full',`data-route="${route}"`);
const head=t=>`${btn('返回','p-nav','text-button mb','data-route="mine"')}<h1>${t}</h1>`;
const calibrationNames={glucose:['血糖标定',[['空腹血糖','mmol/L']]],pressure:['血压标定',[['收缩压','mmHg'],['舒张压','mmHg']]],lipid:['血脂标定',[['总胆固醇','mmol/L']]],uric:['尿酸标定',[['血尿酸','μmol/L']]]};
function calibration(p,kind){const [title,items]=calibrationNames[kind],history=(p.referencePersonal?.calibrations||[]).filter(r=>r.kind===kind);return `${head(title)}<div class="note mt mb">仅保存已有参考读数，不更改设备数据。</div><div class="card">${form('p-r-calibration',`<input type="hidden" name="kind" value="${kind}">`+items.map(([key,unit],i)=>field(`${key}（${unit}）`,'value'+i,'','number',{required:true})).join('')+field('测量日期','date',TODAY,'date',{required:true})+field('检测设备或报告来源','source','','text',{required:true,placeholder:'填写已有测量的来源'})+check('我已核对，以上是本人已有检测结果','confirmed',false),'保存参考读数')}</div><h2 class="section-title">已保存的参考读数</h2>${history.map(r=>`<div class="card mb"><h3>${r.values.map(v=>`${e(v.key)} ${e(v.value)} ${e(v.unit)}`).join('<br>')}</h3><p class="small mt">${e(r.date)} · ${e(r.source)}<br>仅参考记录 · 未应用至设备</p></div>`).join('')||'<p class="small">暂无记录。</p>'}`;}
export const referencePages={
 'calibration-glucose':p=>calibration(p,'glucose'),
 'calibration-pressure':p=>calibration(p,'pressure'),
 'calibration-lipid':p=>calibration(p,'lipid'),
 'calibration-uric':p=>calibration(p,'uric'),
 vision:()=>`${head('视力防控')}<div class="card mt"><h3>用眼与视力资料</h3><p class="small mt">专项服务暂未开放。</p><div class="stack mt">${nav('上传已有资料','capture','primary')}${nav('查看我的报告','reports')}${nav('联系健康管理师','help')}</div></div>`,
 'tongue-records':p=>`${head('舌面诊记录')}<p class="small mt mb">保存舌象与相关图片资料。</p><div class="mobile-list">${p.reports.filter(r=>r.type==='舌象图片'||/舌|面部/.test(r.name)).map(r=>btn(`${e(r.name)}<br><span class="small">${e(r.date)} · ${e(r.status)}</span>`,'p-report','secondary full',`data-id="${e(r.id)}"`)).join('')||'<div class="card"><p class="small">暂无采集记录。</p></div>'}</div><div class="stack mt">${btn(`${icon('camera')}拍摄舌象`,'p-capture','primary full','data-kind="tongue"')}${nav('上传相关资料','capture')}</div>`,
 period:p=>`${head('生理期')}<div class="card mt">${form('p-r-period',field('开始日期','start',TODAY,'date',{required:true})+field('结束日期（可以稍后补充）','end','','date')+field('本人记录或备注','note','','textarea'),'保存记录')}</div><h2 class="section-title">历史记录</h2>${(p.referencePersonal?.periods||[]).map(r=>`<div class="card mb"><h3>${e(r.start)} 至 ${e(r.end||'未填写')}</h3><p class="small mt">${e(r.note||'无备注')}</p></div>`).join('')||'<p class="small">暂无记录。</p>'}`,
 'family-team':p=>`${head('家医团队')}<p class="small mt mb">查看健康管理和院方协作入口。</p><div class="card"><h3>${e(p.manager)}</h3><p class="small mt">负责健康管理师 · 日常记录与执行跟进</p>${nav('联系健康管理师','help','primary')}</div><div class="card mt"><h3>合作院方真人医生</h3><p class="small mt">经本人授权衔接资料；实际线上咨询与诊疗在院方进行。</p>${nav('查看合作院方入口','hospital')}${nav('查看真人联络进展','contact')}</div>`,
 'hospital-green':()=>`${head('三甲绿通')}<div class="card mt"><h3>院方服务衔接</h3><p class="small mt">服务暂未开放，可联系健康管理师。</p><div class="stack mt">${nav('请真人了解我的需求','help','primary')}${nav('合作互联网医院入口','hospital')}${nav('按需申请线下陪诊','accompany')}</div></div>`,
 feedback:(p,db)=>`${head('问题反馈')}<div class="card mt">${form('p-r-feedback',field('您遇到了什么问题？','text','','textarea',{required:true,placeholder:'请描述页面或操作中的问题'}),'提交反馈')}</div><h2 class="section-title">反馈进展</h2>${db.queue.filter(q=>q.patientId===p.id&&q.title==='产品问题反馈').map(q=>`<div class="card mb"><h3>${e(q.status)}</h3><p class="small mt">${e(q.reason)}</p>${q.feedback?`<p class="small mt">${e(q.feedback)}</p>`:''}</div>`).join('')||'<p class="small">暂无反馈。</p>'}`,
 about:()=>`${head('关于华溯健康')}<div class="card mt"><img src="health-manager.svg" alt="健康管理师形象" style="width:90px;display:block;margin:0 auto 18px"><h3>华溯AI健康管理</h3><p class="small mt">用户端演示 V0.9 · 检测、健管、商城、我的</p><p class="small mt">当前采用本地Mock数据；AI、设备、识别、通知和合作服务接口尚未接入。</p></div>`
};
export function referenceAction(act,b,{p,pid,actor}){
 if(!act.startsWith('p-r-'))return false;
 if(act==='p-r-logout')modal('退出演示登录',`<p>退出后，已有演示记录仍保留。</p>${btn('确认退出','p-r-logout-confirm','primary full','style="margin-top:20px"')}${btn('暂不退出','close-modal','secondary full','style="margin-top:12px"')}`);
 else if(act==='p-r-logout-confirm'){mutate('logout',{pid},actor,'已退出演示登录');sessionStorage.removeItem('demo-family-mode');closeModal();location.hash='mine';}
 else throw Error('未找到操作');
 return true;
}
export function referenceForm(name,v,{pid,actor,loginThen}){
 if(!name.startsWith('p-r-'))return false;
 if(name==='p-r-calibration'){
  if(!v.confirmed)throw Error('请先核对已有检测结果');
  const item=calibrationNames[v.kind];if(!item)throw Error('请选择有效的记录类型');
  const values=item[1].map(([key,unit],i)=>({key,unit,value:v['value'+i]}));
  loginThen(()=>mutate('meeting-reference-calibration',{pid,kind:v.kind,date:v.date,source:v.source,values},actor,'参考读数已保存，未应用至设备'));
 }else if(name==='p-r-period')loginThen(()=>mutate('meeting-reference-period',{pid,...v},actor,'本人记录已保存'));
 else if(name==='p-r-feedback'){if(!v.text?.trim())throw Error('请填写问题');loginThen(()=>mutate('help',{pid,title:'产品问题反馈',reason:v.text},actor,'反馈已提交给工作人员'));}
 else throw Error('未找到保存操作');
 return true;
}

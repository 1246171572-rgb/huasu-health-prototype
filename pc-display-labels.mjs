// Display labels only. Stored identifiers and field values stay unchanged.
const text=value=>value===null||value===undefined?'':String(value);
const basicInfoLabels=new Map([
 ['本人电话','本人手机'],
 ['联系人姓名','家属联系人'],
 ['联系人电话','家属电话'],
 ['现住址','常住地址'],
]);
export const pcBasicInfoLabel=label=>basicInfoLabels.get(label)??label;
export function pcDisplayNumber(value){
 const raw=text(value).trim();if(!raw||['—','-','未填写','未记录','暂无'].includes(raw))return '—';
 if(/^\d{1,12}$/.test(raw))return raw;
 let hash=2166136261;for(const character of raw){hash^=character.charCodeAt(0);hash=Math.imul(hash,16777619);}
 return String(100000+(hash>>>0)%900000);
}
export function pcDisplayCycle(value){
 const cycle=value&&typeof value==='object'?value:{id:value};
 const start=text(cycle.start||cycle.startDate).slice(0,10),end=text(cycle.end||cycle.endDate).slice(0,10);
 if(start&&end)return start+' 至 '+end;
 if(start)return start+' 起';if(end)return '截至 '+end;
 const raw=text(cycle.id),date=raw.match(/(20\d{2})[-/]?(0[1-9]|1[0-2])[-/]?(0[1-9]|[12]\d|3[01])/);
 return date?date[1]+'-'+date[2]+'-'+date[3]+' 起':'未填写周期日期';
}
export function pcDisplayText(value){
 if(value===null||value===undefined||value==='')return '—';
 if(Array.isArray(value))return value.map(pcDisplayText).join('、');
 if(typeof value==='object')return text(value.name||value.label||value.text||value.content)||'—';
 const raw=String(value);
 return /^(?:(?:ast|acfld|acform|acind|proto|prototype|mobile|cycle|plan|task|node|order|report|account|customer|client|right|entitlement)[_:\-][A-Za-z0-9_.:\-]+|[ptqrf]\d+|C-[A-Z0-9-]+)$/.test(raw)?pcDisplayNumber(raw):raw;
}
export function pcDisplayField(label,value){
 if(/周期/.test(label)&&!/状态|日期|时间|频次|回顾|范围|内容/.test(label))return pcDisplayCycle(value);
 if(/编号|标识|\bID\b/.test(label))return pcDisplayNumber(value);
 return pcDisplayText(value);
}

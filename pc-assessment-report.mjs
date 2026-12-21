import {healthFieldDefinition,healthFieldHtmlAttributes} from './health-field-contract.mjs';
import {getClientArchiveValue} from './pc-indicator-fields.mjs';
import {e} from './ui.mjs?v=20261028c';

export const PC_ASSESSMENT_REPORT_ROUTE='assessments/reports';
export const PC_ASSESSMENT_REPORT_TITLE='健康管理评估报告';

const headings=['评估摘要','评分结果','后续管理重点','入组建议'];
const evidenceHeaders=['指标／记录项','本次记录','单位','测量／记录日期','来源'];
const display=value=>Array.isArray(value)?value.join('、'):value??'';

export const assessmentScoreValue=score=>score?.value??score?.result??'';
export function renderPcAssessmentBodyField(content,editable=false){
 return `<textarea name="assessment_content" aria-label="评估正文"${editable?'':' readonly'}>${e(content)}</textarea>`;
}

function cell(label,value,unit=''){
 return `<div class="pc-form-field"><div class="pc-form-label">${label}${unit?`<small>${unit}</small>`:''}</div><div class="pc-form-content">${e(display(value))}</div></div>`;
}

function evidenceRows(report,customer){
 const rows=customer&&Array.isArray(report.indicators)?report.indicators:[];
 const evidence=rows.flatMap(row=>{
  if(!row||row.patientId&&row.patientId!==customer.id||row.cycleId&&row.cycleId!==report.cycleId)return [];
  const field=healthFieldDefinition(row.fieldRefId||row.fieldId);
  if(!field)return [];
  const unit=row.unit??'';
  const attrs=healthFieldHtmlAttributes({...field,label:row.label||field.label,definitionUnit:field.unit,unit,date:row.date},row.valueRole||'actual','assessmentReport.indicators');
  const values=[row.label||field.label,row.value,unit,row.date,row.source];
  return [`<tr ${attrs}>${values.map(value=>`<td>${e(display(value))}</td>`).join('')}</tr>`];
 });
 return evidence.length?evidence.join(''):`<tr aria-hidden="true">${'<td></td>'.repeat(evidenceHeaders.length)}</tr>`.repeat(4);
}

export function renderPcAssessmentReport(customer,report={},editable=false){
 const profile=id=>customer?getClientArchiveValue(customer,id):'';
 const state=report.confirmationStatus||'';
 const approved=['已审核','已确认'].includes(state);
 const pending=['待确认','待真人确认',''].includes(state);
 const status=approved?'已审核':pending?'待审核':state;
 const content=typeof report.content==='string'?report.content:'';
 const body=editable
  ? renderPcAssessmentBodyField(content||headings.join('\n\n\n\n\n'),true)
  : content
   ? `<div class="pc-assessment-report-text">${e(content)}</div>`
   : `<div class="pc-assessment-report-outline">${headings.map(heading=>`<h2>${heading}</h2>`).join('')}</div>`;
 const identity=[
  cell('姓名',profile('acfld_1594f07940ca')),cell('评估编号',report.recordId),
  cell('性别',profile('acfld_56dda16ec3a6')),cell('评估类型',report.type),
  cell('年龄',profile('acfld_f7df74d4626e'),'岁'),cell('评估日期',report.date),
  cell('报告版本',approved?(report.confirmedVersion||report.version):report.version),
  cell('健康评分',assessmentScoreValue(report.healthScore),'分')
 ].join('');
 const period=report.period||[report.start,report.end].filter(Boolean).join(' 至 ');
 const scope=cell('管理方向',report.direction)+cell('评估期间',period);
 const audit=cell('审核状态',status)+cell('审核人',approved?report.confirmedBy:'')+cell('审核时间',approved?report.confirmedAt:'');
 return `<div class="arc-plan-preview pc-assessment-report-preview" data-current-wide>
  <article class="arc-plan-paper pc-form-sheet pc-assessment-report" aria-label="${PC_ASSESSMENT_REPORT_TITLE}">
   <h1>${PC_ASSESSMENT_REPORT_TITLE}</h1>
   <section class="pc-form-section"><div class="pc-form-grid">${identity}</div></section>
   <section class="pc-form-section"><header class="pc-form-section-heading"><h2>评估范围</h2></header><div class="pc-form-grid">${scope}</div></section>
   <section class="pc-form-section"><header class="pc-form-section-heading"><h2>本次评估依据</h2></header>
    <table class="pc-form-detail" aria-label="本次评估依据"><thead><tr>${evidenceHeaders.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${evidenceRows(report,customer)}</tbody></table>
   </section>
   <section class="pc-form-section" aria-label="评估正文">
    <header class="pc-form-section-heading"><h2>评估正文</h2></header>
    <div class="pc-assessment-report-body">${body}</div>
   </section>
   <section class="pc-form-section"><div class="pc-form-grid pc-assessment-report-audit">${audit}</div></section>
  </article>
 </div>`;
}

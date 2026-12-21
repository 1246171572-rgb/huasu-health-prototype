import {businessFieldAttrs} from './pc-business-field-contract.mjs';
import {check, e} from './ui.mjs?v=20261028c';

const assessmentTypes = [
  ['initial', '首次评估'],
  ['stage', '阶段性评估'],
  ['final', '期末评估']
];

export const PC_HEALTH_SCORE_RULE_FIELDS = [
  {key:'scope', label:'适用范围', type:'array', valuePath:'settings.scope'},
  {key:'version', label:'规则版本', type:'text', valuePath:'settings.version'},
  {key:'basis', label:'评分依据', type:'textarea', valuePath:'settings.basis'},
  {key:'scale', label:'分值口径', type:'text', valuePath:'settings.scale'}
];

const reportRules = [
  ['评估输入', [
    ['本次评估范围', '复用客户档案和评估期间，并记录所用规则版本。阶段性及期末评估关联本次入组、方案名称和版本。'],
    ['本次评估依据', '引用本次实际采用的指标和记录，保留实际值、单位、日期及来源。']
  ]],
  ['智能体输出', [
    ['建议综合分', '按指定知识库条目及版本给出建议分。分值范围和精度沿用该评分口径。关键资料不足、相互矛盾或缺少评分依据时，分值留空。'],
    ['评分说明', '说明给分理由，并列出对应的客户记录和知识库条目版本。无法给分时，说明待补或待核实的事项。'],
    ['评估报告草稿', '沿用健康管理评估报告。正文使用一个长文本字段，填写评估摘要、评分结果、后续管理重点及适用的入组建议。生成后进入待审核。']
  ]],
  ['审核确认', [
    ['审核结论', '以真人健康管理师的审核结论为准。退回时记录原因，修改后重新送审。'],
    ['审核记录', '记录审核人、审核时间和确认的报告版本。审核有调整时，保留原建议和调整说明。']
  ]],
  ['对客发放', [
    ['最终综合分', '取真人健康管理师确认的分值，与正式报告使用同一确认版本。'],
    ['正式报告', '发放真人健康管理师确认的正文。分值或正文变更后，新版本重新送审。'],
    ['发放条件', '分值和正文均获真人健康管理师确认后，进入待发放。向客户发放成功后标记为已发放。']
  ]]
];

let editing = false;
let settings = {scope:assessmentTypes.map(([key])=>key), version:'', basis:'', scale:''};

function formRow(label, content, attributes = '', labelId = '') {
  const id = labelId ? ` id="${labelId}"` : '';
  return `<div class="pc-form-field pc-form-wide"${attributes}>
    <span class="pc-form-label"${id}>${e(label)}</span>
    <div class="pc-form-content">${content}</div>
  </div>`;
}

function formSection(title, rows) {
  return `<section class="pc-form-section">
    <header class="pc-form-section-heading"><h2>${e(title)}</h2></header>
    <div class="pc-form-grid">${rows.join('')}</div>
  </section>`;
}

function configRow({key, label, type, valuePath}) {
  const labelId = `score-rule-${key}-label`;
  const value = settings[key];
  const attributes = businessFieldAttrs('config', 'healthScoreRule.'+key, label, type, {
    actualStore:'module:pc-score-design.settings',
    sourceKind:'page-memory-only-rule-config',
    valuePath
  });
  let content;
  if (key === 'scope') {
    content = editing
      ? `<div class="rs-options-many" role="group" aria-labelledby="${labelId}">
          ${assessmentTypes.map(([id, name])=>check(name, 'scope_'+id, value.includes(id))).join('')}
        </div>`
      : e(assessmentTypes.filter(([id])=>value.includes(id)).map(([, name])=>name).join('、'));
  } else if (!editing) {
    content = `<div class="rs-read-value">${e(value || '—')}</div>`;
  } else {
    const control = `name="${key}" aria-labelledby="${labelId}"`;
    content = type === 'textarea'
      ? `<textarea ${control} rows="3">${e(value)}</textarea>`
      : `<input ${control} type="text" value="${e(value)}">`;
  }
  return formRow(label, content, attributes, labelId);
}

function refreshMock() {
  const root = globalThis.document?.querySelector('.scoring-design');
  if (!root) return;
  root.outerHTML = renderPcScoreDesign('system/design');
  window.dispatchEvent(new CustomEvent('pc-prototype-updated'));
}

export function pcScoreDesignAction(action) {
  if (action !== 'pc-score-edit' && action !== 'pc-score-cancel') return false;
  editing = action === 'pc-score-edit';
  refreshMock();
  return true;
}

export function pcScoreDesignForm(name, values) {
  if (name !== 'a-score-design') return false;
  if (!editing) throw Error('请先点击编辑规则');
  const scope = assessmentTypes.filter(([key])=>values['scope_'+key]).map(([key])=>key);
  if (!scope.length) throw Error('请选择至少一种评估类型');
  settings = {
    scope,
    version:String(values.version ?? '').trim(),
    basis:String(values.basis ?? '').trim(),
    scale:String(values.scale ?? '').trim()
  };
  editing = false;
  refreshMock();
  return true;
}

export function renderPcScoreDesign(route) {
  if (route.split('?')[0] !== 'system/design') return null;
  const sections = [
    formSection('规则配置', PC_HEALTH_SCORE_RULE_FIELDS.map(configRow)),
    ...reportRules.map(([title, rows])=>
      formSection(title, rows.map(([label, rule])=>formRow(label, e(rule)))))
  ].join('');
  const content = editing
    ? `<form class="pc-form-sheet" data-form="a-score-design">${sections}
        <div class="score-design-edit-footer">
          <button class="btn secondary" type="button" data-act="pc-score-cancel">取消</button>
          <button class="btn primary" type="submit">保存设置</button>
        </div>
      </form>`
    : `<div class="pc-form-sheet">${sections}</div>`;
  return `<div class="scoring-design">
    <div class="pc-title">
      <h1>综合评分规则</h1>
      ${editing ? '' : '<button class="btn primary" type="button" data-act="pc-score-edit">编辑规则</button>'}
    </div>
    ${content}
  </div>`;
}

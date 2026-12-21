import {
  packages, extras, createState, buy, linkPlan, approvePlan, signPlan,
  saveTemplate, scheduleStart, conditions, today, coverage,
  standardPlans, templateFor, recommendationFor, assessmentFor, assessmentQuestions, submitAssessment,
} from './flow.mjs';
import { assessmentDialogue } from './assessment-view.mjs';

const storageKey = 'wenkang:plan-package-start:split-v1';
const patient = document.body.dataset.surface === 'patient';
let state = readState();
const pages = [
  { label: '关联个人方案', role: '健管师 · 健管方案', view: linkView },
  { label: '方案审核', role: '健管师 · 健管方案', view: reviewView },
  { label: '方案启动', role: '健管师 · 健管方案', view: startView },
];
const steps = document.querySelector('#steps');
const stage = document.querySelector('#stage');
const overview = document.querySelector('#overview');
const pageTitle = document.querySelector('#page-title');
const templateToggle = document.querySelector('#template-toggle');
const packageFor = (id) => packages.find((item) => item.id === id);
const priceFormatter = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });
const money = (cents) => priceFormatter.format(cents / 100);
const dates = (date) => date.replaceAll('-', '/');
let page = lastAvailablePage();
let editingTemplate = false;
let editingTemplateId = 'general';
let assessmentAnswers = [];

function readState(fallback = createState()) {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) return JSON.parse(stored);
  } catch {
    // The flow also works when browser storage is unavailable.
  }
  return fallback;
}

function updateState(change) {
  state = readState(state);
  if (!change(state)) return false;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Current tab state remains available.
  }
  return true;
}

function lastAvailablePage() {
  if (state.approved) return 2;
  return state.plan ? 1 : 0;
}

function selection() {
  const chosen = packageFor(recommendationFor(state).packageId);
  const addOns = extras.filter((item) => state.extraIds.includes(item.id));
  return {
    packageName: chosen.name,
    packageId: chosen.id,
    quantity: state.quantity,
    days: chosen.days,
    price: chosen.price,
    extraIds: state.extraIds,
    total: chosen.price * state.quantity + addOns.reduce((sum, item) => sum + item.price, 0),
  };
}

function details(rows) {
  return `<dl class="detail-grid">${rows.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
}

function notice(title, text) {
  return `<div class="notice" role="status"><strong>${title}</strong>${text ? `<span>${text}</span>` : ''}</div>`;
}

function panel(title, context, body, footer = '') {
  return `<article class="panel">
    <header class="panel-header"><div><p class="step-context">${context}</p><h2 id="stage-title" tabindex="-1">${title}</h2></div></header>
    <div class="panel-body">${body}</div>
    ${footer ? `<footer class="panel-footer">${footer}</footer>` : ''}
  </article>`;
}

function primary(label, action, disabled = false) {
  return `<button class="button primary" type="button" data-action="${action}" ${disabled ? 'disabled' : ''}>${label}</button>`;
}

function pageLink(label, hash, plain = false) {
  return `<a class="button ${plain ? '' : 'primary'}" href="#${hash}">${label}</a>`;
}

function patientRoute() {
  const hash = window.location.hash.slice(1);
  if (hash === 'mall' || hash === 'assessment') return hash;
  if (hash === 'sign' && state.approved && !state.signed) return hash;
  return 'care';
}

function bookingFacts(order) {
  return details([
    ['订单编号', order.id],
    ['服务包', order.packageName],
    ['已购份数', `${order.quantity} 份`],
    ['覆盖天数', `${order.days * order.quantity} 天`],
  ]);
}

function planFacts() {
  return details([
    ['个人方案', state.plan.name],
    ['方案版本', `V${state.plan.version || 1}`],
    ['服务包', `${state.order.packageName} × ${state.order.quantity} 份`],
    ['服务期', `${state.order.days * state.order.quantity} 天`],
    ['执行与随访', '日常记录、任务提醒、主动随访'],
  ]);
}

function assessmentScore() {
  return `<div class="list-row"><strong>综合评估评分</strong>
    <span class="assessment-score"><strong>${assessmentFor(state).score}</strong><small> 分</small></span></div>`;
}

function careView() {
  const startState = conditions(state).active ? '已启动' : '待启动';
  const status = state.signed ? `已签约 · ${startState}` : '待签约';
  if (state.approved) {
    return panel('我的个人方案', '养护', `
      ${assessmentScore()}
      ${planFacts()}
      ${notice(status, '')}
    `, `<div class="care-card-actions">
      ${pageLink('开始综合评估', 'assessment', true)}
      ${state.signed ? '' : pageLink('查看方案并签约', 'sign')}
    </div>`);
  }

  const recommendation = recommendationFor(state);
  return panel('推荐标准方案', '养护', `
    ${assessmentScore()}
    ${details([
      ['标准方案', recommendation.name],
      ['推荐服务包', packageFor(recommendation.packageId).name],
    ])}
    ${state.order ? notice('已购服务包', `${state.order.packageName} · ${state.plan ? '方案待审核' : '方案待安排'}`) : ''}
  `, `<div class="care-card-actions">
    ${pageLink('开始综合评估', 'assessment', true)}
    ${pageLink(state.order ? '查看已购服务包' : '去商城查看服务包', 'mall')}
  </div>`);
}

function assessmentView() {
  const complete = assessmentAnswers.length === assessmentQuestions.length;
  return panel('综合评估', 'AI健康管家', assessmentDialogue(assessmentAnswers), `
    ${pageLink('返回养护', 'care', true)}
    ${primary('提交综合评估', 'submit-assessment', !complete)}
  `);
}

function purchaseView() {
  if (state.order) {
    const names = extras.filter((item) => state.order.extraIds.includes(item.id)).map((item) => item.name);
    return panel('服务包已购买', '商城', `
      ${notice('购买成功', state.plan ? '已关联个人方案' : '方案待安排')}
      ${bookingFacts(state.order)}
      ${names.length ? details([['加购单品', names.join('、')]]) : ''}
    `, pageLink('返回养护', 'care'));
  }

  const item = selection();
  return panel('购买服务包', '商城', `
    <div class="product-line">
      <div class="product-icon" aria-hidden="true">${item.packageId}</div>
      <div class="product-meta"><div><strong>${item.packageName}</strong><span class="badge">非医疗级</span></div>
      <span>${item.days} 天／份 · 支持连续使用</span><b class="amount">${money(item.price)}／份</b></div>
    </div>
    <div class="list-row">
      <span id="quantity-label"><strong>购买份数</strong></span>
      <div class="qty" role="group" aria-labelledby="quantity-label">
        <button type="button" data-action="decrease" aria-label="减少份数" ${state.quantity === 1 ? 'disabled' : ''}>−</button>
        <output aria-live="polite">${state.quantity}</output>
        <button type="button" data-action="increase" aria-label="增加份数">+</button>
      </div>
    </div>
    <fieldset class="field"><legend class="field-label">加购单品</legend>
      ${extras.map((extra) => `<label class="option-row">
        <input type="checkbox" name="extra" value="${extra.id}" ${state.extraIds.includes(extra.id) ? 'checked' : ''}>
        <span>${extra.name}</span><strong class="amount">${money(extra.price)}</strong>
      </label>`).join('')}
    </fieldset>
  `, `<span>合计 <strong class="amount" id="checkout-total">${money(item.total)}</strong></span>${primary('确认购买', 'purchase')}`);
}

function linkView() {
  if (!state.order) return panel('关联个人方案', '健康管家 · 健管方案', '<p class="empty">暂无已购服务包</p>');
  return panel('关联个人方案', '健康管家 · 健管方案', `
    ${bookingFacts(state.order)}
    ${details([['标准方案', state.order.templateName || standardPlans[0].name], ['关联状态', state.plan ? '已关联' : '待关联']])}
  `, state.plan ? primary('查看方案审核', 'next') : primary('关联订单并创建方案', 'link'));
}

function reviewView() {
  return panel('方案审核', '健管师 · 健管方案', `
    ${planFacts()}
    ${notice(state.approved ? '已审核并推送' : '待审核', '')}
  `, state.approved ? primary('查看方案启动', 'next') : primary('审核并推送', 'review'));
}

function signView() {
  return panel('方案签约', '养护', `
    ${planFacts()}
    <label class="choice-row"><input id="agreement" type="checkbox"><span>我已阅读并同意本期个人方案</span></label>
  `, `${pageLink('返回养护', 'care', true)}${primary('签约同意', 'sign', true)}`);
}

function readiness() {
  const { purchased, reviewedAndSigned, dateReached } = conditions(state);
  const purchaseStatus = purchased ? `已购 ${state.order.quantity} 份` : '待关联已购服务包';
  const reviewStatus = reviewedAndSigned ? '已审核 · 已签约' : state.approved ? '待客户签约' : '待审核';
  const dateStatus = dateReached ? '已到达启动日期' : state.startDate ? '未到启动日期' : '待选定日期';
  const rows = [
    ['服务包已购买', purchaseStatus, purchased],
    ['方案已审核且客户已签约', reviewStatus, reviewedAndSigned],
    ['到达选定的启动日期', dateStatus, dateReached],
  ];
  return `<ul class="status-list">${rows.map(([label, value, done]) => `
    <li class="status-row"><span class="status-icon ${done ? 'is-done' : ''}" aria-hidden="true">${done ? '✓' : '·'}</span>
    <strong>${label}</strong><span class="badge">${value}</span></li>`).join('')}</ul>`;
}

function coverageView() {
  const periods = coverage(state);
  if (!periods.length) return '';
  return `<section class="field"><h3 class="field-label">服务排期</h3>
    <ol class="coverage-list">${periods.map(({ number, start, end }) =>
      `<li class="coverage-item"><strong>第 ${number} 份</strong><span class="tabular">${dates(start)} 至 ${dates(end)}</span></li>`).join('')}</ol>
  </section>`;
}

function startView() {
  const { active } = conditions(state);
  const currentDate = today();
  const canSchedule = state.signed && !active;
  return panel(active ? '方案已启动' : '方案启动', '健管师 · 健管方案', `
    ${active ? notice('执行与随访已开始', `${state.order.days * state.order.quantity} 天管理周期`) : ''}
    ${readiness()}
    ${active ? details([['启动日期', dates(state.startDate)]]) : ''}
    ${canSchedule ? `
      <form class="field" id="start-form">
        <label class="field-label" for="start-date">启动日期</label>
        <div class="choice-row"><input id="start-date" name="date" type="date" min="${currentDate}" value="${state.startDate || currentDate}" required>
          <span>今日 ${dates(currentDate)}</span></div>
      </form>` : ''
    }
    ${coverageView()}
  `, canSchedule ? `
    <span class="step-context">${state.startDate ? '待启动' : ''}</span>
    <button class="button primary" form="start-form" type="submit">保存启动日期</button>
  ` : '');
}

function templateView() {
  const template = templateFor(state, editingTemplateId);
  return panel('标准方案配置', '健管档案配置 · 标准模板', `
    <div class="field"><label class="field-label" for="standard-template">标准方案</label>
      <select id="standard-template">${standardPlans.map((item) => `<option value="${item.id}" ${item.id === template.id ? 'selected' : ''}>${item.name}</option>`).join('')}</select>
    </div>
    ${details([['当前推荐包', packageFor(template.packageId).name]])}
    <form class="field" id="template-form">
      <label class="field-label" for="recommended-package">推荐服务包</label>
      <select id="recommended-package" name="package">
        ${packages.map((item) => `<option value="${item.id}" ${item.id === template.packageId ? 'selected' : ''}>${item.name} · ${item.days} 天</option>`).join('')}
      </select>
      <div id="template-message" aria-live="polite"></div>
    </form>`
  , '<button class="button subtle" type="button" data-action="return">返回</button><button class="button primary" form="template-form" type="submit">保存配置</button>');
}

function renderOverview() {
  const item = state.order || (patient ? selection() : null);
  const active = conditions(state).active;
  let status = '待购买';
  if (state.order) status = '方案待安排';
  if (state.plan) status = '待审核';
  if (state.approved) status = '待签约';
  if (state.signed) status = '已签约';
  if (!patient && state.signed) status = state.startDate ? '待启动' : '待选定启动日期';
  if (!patient && active) status = '已启动';
  const extraNames = extras.filter((extra) => item?.extraIds.includes(extra.id)).map((extra) => extra.name);
  overview.innerHTML = `<section class="panel">
    <header class="panel-header"><h2>本期概览</h2></header>
    <div class="panel-body">
      ${details([...(item ? [
        ['服务包', item.packageName],
        ['购买份数', `${item.quantity} 份`],
        ['覆盖天数', `${item.days * item.quantity} 天`],
        ['加购单品', extraNames.join('、') || '无'],
        [state.order ? '订单金额' : '合计', money(item.total)],
      ] : []),
        ['办理状态', `<span class="badge">${status}</span>`],
      ])}
    </div>
  </section>`;
  const total = document.querySelector('#checkout-total');
  if (total && item) total.textContent = money(item.total);
}

function render({ focus = false } = {}) {
  if (patient) {
    const route = patientRoute();
    const inMall = route === 'mall';
    const views = { care: careView, mall: purchaseView, assessment: assessmentView, sign: signView };
    pageTitle.textContent = inMall ? '商城' : '养护';
    document.title = pageTitle.textContent;
    steps.innerHTML = `<ol class="step-list">${[['care', '养护'], ['mall', '商城']].map(([hash, label]) => {
      const current = hash === (inMall ? 'mall' : 'care');
      return `<li><a class="step-button ${current ? 'is-current' : ''}" href="#${hash}" ${current ? 'aria-current="page"' : ''}><strong class="step-title">${label}</strong></a></li>`;
    }).join('')}</ol>`;
    stage.innerHTML = views[route]();
    overview.hidden = !inMall;
    if (inMall) renderOverview();
    if (focus) document.querySelector('#stage-title').focus();
    return;
  }

  const max = lastAvailablePage();
  page = Math.min(page, max);
  const complete = conditions(state).active;
  steps.innerHTML = `<ol class="step-list">${pages.map((item, index) => {
    const current = !editingTemplate && index === page;
    const done = index < max || index === pages.length - 1 && complete;
    return `<li><button type="button" class="step-button ${current ? 'is-current' : ''} ${done ? 'is-done' : ''}"
      data-step="${index}" ${current ? 'aria-current="step"' : ''} ${index > max ? 'disabled' : ''}>
      <span class="step-index" aria-hidden="true">${done ? '✓' : index + 1}</span>
      <strong class="step-title">${item.label}</strong>
      <small class="step-context">${item.role}</small>
    </button></li>`;
  }).join('')}</ol>`;
  if (templateToggle) templateToggle.textContent = editingTemplate ? '返回健管方案' : '标准方案配置';
  stage.innerHTML = editingTemplate ? templateView() : pages[page].view();
  renderOverview();
  if (focus) document.querySelector('#stage-title').focus();
}

function advance(action) {
  if (!updateState(action)) return;
  page = lastAvailablePage();
  render({ focus: true });
}

function toggleTemplate() {
  editingTemplate = !editingTemplate;
  render({ focus: true });
}

templateToggle?.addEventListener('click', toggleTemplate);
steps.addEventListener('click', (event) => {
  const button = event.target.closest('[data-step]');
  if (!button || button.disabled) return;
  page = Number(button.dataset.step);
  editingTemplate = false;
  render({ focus: true });
});

stage.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const { action } = button.dataset;
  if (patient && action === 'assessment-answer') {
    const answer = Number(button.dataset.answer);
    const question = assessmentQuestions[assessmentAnswers.length];
    if (question?.options.some((option) => option.value === answer)) {
      assessmentAnswers.push(answer);
      render();
      const focusTarget = stage.querySelector('#assessment-current-question') ||
        stage.querySelector('[data-action="submit-assessment"]');
      focusTarget?.focus();
    }
    return;
  }
  if (patient && action === 'submit-assessment') {
    if (updateState((current) => submitAssessment(current, assessmentAnswers))) {
      assessmentAnswers = [];
      window.location.hash = 'care';
    }
    return;
  }
  if (patient && (action === 'increase' || action === 'decrease')) {
    const changed = updateState((current) => {
      if (current.order) return false;
      current.quantity = Math.max(1, current.quantity + (action === 'increase' ? 1 : -1));
      return true;
    });
    if (!changed) return render();
    stage.querySelector('output').textContent = state.quantity;
    stage.querySelector('[data-action="decrease"]').disabled = state.quantity === 1;
    if (button.disabled) stage.querySelector('[data-action="increase"]').focus();
    renderOverview();
    return;
  }
  if (patient && action === 'purchase') {
    updateState(buy);
    render({ focus: true });
  }
  if (!patient && action === 'link') advance(linkPlan);
  if (!patient && action === 'review') advance(approvePlan);
  if (patient && action === 'sign' && stage.querySelector('#agreement')?.checked && updateState(signPlan)) {
    window.location.hash = 'care';
  }
  if (!patient && action === 'return') toggleTemplate();
  if (action === 'next') {
    page = Math.min(page + 1, lastAvailablePage());
    render({ focus: true });
  }
});

stage.addEventListener('change', (event) => {
  const input = event.target;
  if (!patient && input.id === 'standard-template') {
    editingTemplateId = input.value;
    render();
    stage.querySelector('#standard-template').focus();
  }
  if (patient && input.name === 'extra') {
    const extraIds = Array.from(stage.querySelectorAll('[name="extra"]:checked'), (item) => item.value);
    const changed = updateState((current) => {
      if (current.order) return false;
      current.extraIds = extraIds;
      return true;
    });
    if (!changed) return render();
    renderOverview();
  }
  if (input.id === 'agreement') stage.querySelector('[data-action="sign"]').disabled = !input.checked;
});

stage.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!patient && event.target.id === 'start-form') {
    const date = new FormData(event.target).get('date');
    updateState((current) => scheduleStart(current, date));
    render({ focus: true });
  }
  if (!patient && event.target.id === 'template-form') {
    const packageId = new FormData(event.target).get('package');
    if (!updateState((current) => saveTemplate(current, packageId, editingTemplateId))) return;
    render();
    stage.querySelector('#template-message').textContent = '已保存';
  }
});

window.addEventListener('storage', (event) => {
  if (event.key !== storageKey) return;
  state = readState();
  render();
});

window.addEventListener('hashchange', () => {
  if (!patient) return;
  if (patientRoute() !== 'assessment') assessmentAnswers = [];
  render({ focus: true });
});

let previousDate = today();
setInterval(() => {
  const currentDate = today();
  if (previousDate !== currentDate) {
    previousDate = currentDate;
    render();
  }
}, 30_000);

render();

import {load, showcaseFirst} from '../../store.mjs';
import {canAccessPcRoute} from '../../pc-role-config-model.mjs?v=20261110-commerce-final1';
import {buildPrecallData} from '../../adapters/wenkang-precall-data.mjs';

const form = document.querySelector('#summary-form');
const result = document.querySelector('#result');
const back = document.querySelector('#back');
const {customer, mode, asOf} = form.elements;
const today = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Shanghai'}).format(new Date());
const followupRoute = id => 'client/' + encodeURIComponent(id) + '/framework/followups';

function readWorkspace() {
  const accountId = sessionStorage.getItem('demo-account-pc');
  const role = sessionStorage.getItem('demo-role-pc');
  const db = load();
  const account = db.accounts.find(item => item.id === accountId && item.enabled);
  const roleName = {manager: '健康管理师', admin: '管理员'}[role];
  if (!roleName || account?.role !== roleName) return null;
  const scope = new Set((account.scope || '').split(','));
  const allowPcRoute = route => canAccessPcRoute(db, role, route);
  const patients = showcaseFirst(db.patients.filter(patient =>
    (role === 'admin' || scope.has(patient.id)) && allowPcRoute(followupRoute(patient.id))));
  return {db, role, patients, allowPcRoute};
}

const workspace = readWorkspace();
const selectedId = new URLSearchParams(location.search).get('customer');
function updateCustomer() {
  const patient = workspace?.patients.find(item => item.id === customer.value);
  if (!patient) return;
  back.href = '/workbench.html#' + followupRoute(patient.id);
  back.textContent = '返回跟踪随访';
  result.hidden = true;
  result.textContent = '';
}

if (selectedId && workspace && !workspace.patients.some(patient => patient.id === selectedId)) {
  result.hidden = false;
  result.textContent = '当前账号无权查看该客户。';
} else if (workspace?.patients.length) {
  for (const patient of workspace.patients) customer.add(new Option(patient.name, patient.id));
  if (selectedId) customer.value = selectedId;
  asOf.value = asOf.max = today;
  form.hidden = false;
  updateCustomer();
} else {
  result.hidden = false;
  result.textContent = workspace ? '当前账号没有可查看的客户。' : '请先登录 PC 工作台。';
}

form.addEventListener('change', updateCustomer);
form.addEventListener('submit', async event => {
  event.preventDefault();
  const context = readWorkspace();
  const patient = context?.patients.find(item => item.id === customer.value);
  result.hidden = false;
  if (!patient) {
    result.textContent = '当前账号无权查看该客户。';
    return;
  }
  const button = form.querySelector('button');
  for (const control of [customer, mode, asOf, button]) control.disabled = true;
  result.textContent = '正在生成…';
  try {
    const data = buildPrecallData(patient, context, {mode: mode.value, asOf: asOf.value});
    const response = await fetch('/api/demo/followup-advice', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data),
    });
    const reply = await response.json();
    result.textContent = response.ok && reply.answer
      ? reply.answer.replace(/\*\*/g, '') : reply.message || '暂时无法生成随访摘要。';
  } catch {
    result.textContent = '暂时无法生成随访摘要，请稍后再试。';
  } finally {
    for (const control of [customer, mode, asOf, button]) control.disabled = false;
  }
});

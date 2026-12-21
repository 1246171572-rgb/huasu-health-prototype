// 患者端入口注入：不修改打包产物，只在渲染后用 DOM 挂载新入口。
const ASSESSMENT_LABEL = '分析评估';
const CHAT_LABEL = '健康问卷';
const UPLOAD_LABEL = '上传报告';
const MARK = 'data-ai-entry';

function isPatientPage() { return document.body?.dataset?.app === 'patient'; }

function goChat() { location.href = 'ai-butler.html'; }
function goAssessment() {
  const existing = document.getElementById('ai-report-overlay');
  if (existing) { existing.style.display = 'block'; return; }
  const wrap = document.createElement('div');
  wrap.id = 'ai-report-overlay';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#f5f7fa;overflow-y:auto;padding:18px 14px 40px;-webkit-overflow-scrolling:touch';
  wrap.innerHTML = `
    <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:20px;font-size:19px;color:#1f2937;line-height:1.7">
      <h2 style="margin:0 0 6px;font-size:21px">健康评估报告</h2>
      <p style="margin:0;color:#6b7280;font-size:16px">演示数据 · 非正式报告</p>
      <div style="margin-top:16px"><div style="font-size:44px;font-weight:700;color:#0083e6;line-height:1.1">82<span style="font-size:18px;font-weight:400;color:#6b7280"> / 100</span></div><p style="margin:4px 0 0;color:#6b7280;font-size:16px">整体状态：良好，有 2 项需要关注</p></div>
      <h3 style="margin:20px 0 8px;font-size:19px">分项情况</h3>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed #e5e7eb">血压管理<strong>需要关注</strong></div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed #e5e7eb">血糖管理<strong>良好</strong></div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed #e5e7eb">睡眠质量<strong>需要关注</strong></div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed #e5e7eb">运动情况<strong>一般</strong></div>
      <div style="display:flex;justify-content:space-between;padding:10px 0">用药依从<strong>良好</strong></div>
      <h3 style="margin:20px 0 8px;font-size:19px">建议关注</h3>
      <p style="margin:6px 0">近两周血压偏高，建议每天早晚各量一次并记下来；睡眠偏浅，可以固定时间上床、睡前少看手机。</p>
      <h3 style="margin:20px 0 8px;font-size:19px">下一步</h3>
      <p style="margin:6px 0">可以把最近的体检报告传上来，健康管家帮您一起看；也可以找真人健康管理师再确认一次。</p>
      <p style="margin:12px 0 0;padding:12px;border-radius:12px;background:#fff7ed;color:#b45309;font-size:16px">本页为原型演示数据，不作为医疗诊断或治疗依据；涉及医学判断请咨询正规医疗机构真人医生。</p>
      <button id="ai-report-close" type="button" style="width:100%;margin-top:18px;padding:16px;font-size:19px;font-weight:600;border:none;border-radius:14px;background:#0083e6;color:#fff">返回对话</button>
    </div>`;
  wrap.querySelector('#ai-report-close').addEventListener('click', () => wrap.remove());
  document.body.append(wrap);
}

function addFloating() {
  if (document.querySelector(`[${MARK}="float"]`)) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute(MARK, 'float');
  button.className = 'ab-float';
  button.textContent = '管家';
  button.setAttribute('aria-label', '打开AI健康管家');
  button.addEventListener('click', goChat);
  document.body.append(button);
}

/** 在模块按钮组里补一个「分析评估」，位置、样式与现有按钮一致。 */
function patchModuleGroups() {
  const anchors = [...document.querySelectorAll('button')].filter(
    (node) => node.textContent.trim() === CHAT_LABEL && !node.hasAttribute(MARK),
  );
  for (const anchor of anchors) {
    const group = anchor.parentElement;
    if (!group || group.querySelector(`[${MARK}="assessment"]`)) continue;
    const template = [...group.children].find((node) => node.textContent.trim() === UPLOAD_LABEL) || anchor;
    const button = template.cloneNode(false);
    button.type = 'button';
    button.setAttribute(MARK, 'assessment');
    button.removeAttribute('disabled');
    button.textContent = ASSESSMENT_LABEL;
    button.addEventListener('click', goAssessment);
    template.after(button);
  }
}

/** 「上传报告」原来跳的页面在手机上看不清，这里统一切到照片上传页。 */
function interceptClicks(event) {
  const button = event.target.closest?.('button');
  if (!button || button.hasAttribute(MARK)) return;
  if (button.textContent.trim() !== UPLOAD_LABEL) return;
  event.preventDefault();
  event.stopPropagation();
  location.href = 'ai-report-upload.html';
}

let scheduled = false;
function schedule() {
  if (scheduled) return;
  scheduled = true;
  setTimeout(() => {
    scheduled = false;
    patchModuleGroups();
    addFloating();
  }, 200);
}

function injectStyle() {
  if (document.getElementById('ab-float-style')) return;
  const style = document.createElement('style');
  style.id = 'ab-float-style';
  style.textContent = '.ab-float{position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:99999;width:64px;height:64px;border-radius:50%;border:none;background:#0083e6;color:#fff;font-size:15px;font-weight:600;box-shadow:0 8px 22px rgba(0,131,230,.42);-webkit-tap-highlight-color:transparent}';
  document.head.append(style);
}

if (isPatientPage()) {
  injectStyle();
  document.addEventListener('click', interceptClicks, true);
  new MutationObserver(schedule).observe(document.body, {childList: true, subtree: true});
  schedule();
}

import {screens,openInstructions} from './catalog.mjs';

const normalize = value => value.replace(/\s+/g, ' ').trim();
const waitFor = (doc, read, description, timeout = 8000) => new Promise((resolve, reject) => {
  const observer = new MutationObserver(check);
  const timer = setTimeout(() => {
    observer.disconnect();
    reject(new Error(description));
  }, timeout);
  function check() {
    const result = read();
    if (!result) return;
    observer.disconnect();
    clearTimeout(timer);
    resolve(result);
  }
  observer.observe(doc.documentElement, {childList: true, subtree: true, attributes: true, characterData: true});
  check();
});

export async function showScreen(frame, id) {
  const screen = screens.get(id);
  const {route, steps, role} = openInstructions(id);
  const win = frame.contentWindow;
  const wait = (read, description, timeout) => waitFor(win.document, read, description, timeout);
  const ready = () => win.document.querySelector('.pc-content[data-pc-route], .pc-login');
  await wait(ready, '工作台未打开。', 12000);
  let doc = win.document;
  const login = () => doc.querySelector('.pc-login [data-act="pc-login"][data-role="' + role + '"]');
  const leave = doc.querySelector('[data-act="pc-logout"]');
  if (leave && win.sessionStorage.getItem('demo-role-pc') !== role) {
    leave.click();
    await wait(login, '登录入口未打开。');
  }
  doc.querySelector('#modal-root')?.replaceChildren();
  const entry = login();
  if (entry) {
    win.history.replaceState(null, '', '#' + route);
    entry.click();
    await wait(() => doc.querySelector('.pc-content[data-pc-route]'), '工作台登录失败。');
  } else {
    const before = doc.querySelector('.pc-content');
    if (win.location.hash === '#' + route) win.dispatchEvent(new win.HashChangeEvent('hashchange'));
    else win.location.hash = route;
    await wait(() => {
      const after = doc.querySelector('.pc-content');
      return after && (after !== before || after.dataset.pcRoute === route) && after;
    }, '目标页面未打开。');
  }
  for (const {click, text} of steps) {
    const target = await wait(() => [...doc.querySelectorAll(click)].find(item =>
      item.getClientRects().length && !item.disabled && (text === undefined || normalize(item.textContent) === text)
    ), '找不到操作入口：' + (text || click));
    target.click();
    doc = win.document;
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  if (screen.scope) await wait(() => doc.querySelector(screen.scope)?.getClientRects().length, '目标弹框未打开。');
  if (screen.expect) await wait(() => doc.body.innerText.includes(screen.expect), '未显示：' + screen.expect);
  await doc.fonts.ready;
  return doc.querySelector('.pc-content')?.dataset.pcRoute;
}

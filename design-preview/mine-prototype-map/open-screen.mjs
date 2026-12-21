import {sharedScreens} from './shared-screens.mjs';
import {modules, mineSections} from './screen-manifests.mjs';

export async function getScreen(id) {
  const group = {wk: modules[0], care: modules[1], checkin: modules[2], shop: modules[3],
    acc: mineSections[1], health: mineSections[2], svc: mineSections[3]}[id.split('-')[0]] || mineSections[0];
  const screen=(await group.screens()).find(screen => screen.id === id);
  const target=sharedScreens.get(id);
  if(screen&&target&&(id.startsWith('care-report-')||id==='care-score'||id==='care-score-report-share')){
    const source=await getScreen(target);
    return {...screen,component:'PatientCarePages',route:source.route,actions:source.actions,expect:source.expect};
  }
  return screen;
}

export function waitFor(doc, read, timeoutMs = 4500) {
  return new Promise((resolve, reject) => {
    const observer = new MutationObserver(check);
    const timeout = setTimeout(() => {
      observer.disconnect();
      reject(new Error('页面未能打开，请刷新重试。'));
    }, timeoutMs);
    function check() {
      const result = read();
      if (!result) return;
      observer.disconnect();
      clearTimeout(timeout);
      resolve(result);
    }
    observer.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, characterData: true });
    check();
  });
}

function componentState(vnode, name) {
  if (!vnode || typeof vnode !== 'object') return;
  const vm = vnode.component;
  if (vm?.type?.name === name) return vm.setupState;
  if (vm?.subTree) return componentState(vm.subTree, name);
  if (Array.isArray(vnode.children)) {
    for (const child of vnode.children) {
      const state = componentState(child, name);
      if (state) return state;
    }
  }
}

const normalize = value => value.replace(/\s+/g, ' ').trim();

export async function showScreen(frame, screen) {
  const doc = frame.contentDocument;
  const app = await waitFor(doc, () => doc.querySelector('#app[data-v-app]'), 8000);
  const nextTick = frame.contentWindow.Vue.nextTick;
  const findComponent = name => componentState(app._vnode, name);
  const component = name => waitFor(doc, () => findComponent(name));
  const progress = frame.ownerDocument.documentElement.dataset;
  progress.errorAt = 'prepare';
  await screen.prepare?.({doc, findComponent, app, frame});
  await nextTick();
  let pages;
  if (screen.route) {
    progress.errorAt = screen.component || 'PatientMinePages';
    pages = await component(screen.component || 'PatientMinePages');
    for (const route of [screen.route].flat()) {
      progress.errorAt = route;
      pages[screen.method || 'open'](route);
      await nextTick();
    }
  }
  for (const action of screen.actions || []) {
    progress.errorAt = [action.click || action.fill || action.file || action.wait || action.method, action.text].filter(Boolean).join(' ');
    if (action.component) {
      const state = await component(action.component);
      await state[action.method](...(action.args || []));
      await nextTick();
      continue;
    }
    if (action.wait) {
      await waitFor(doc, () => doc.querySelector(action.wait));
      continue;
    }
    const element = await waitFor(doc, () => [...doc.querySelectorAll(action.click || action.fill || action.file)].find(el =>
      (action.file || el.getClientRects().length) && (action.text === undefined || normalize(el.textContent) === normalize(action.text))));
    if (action.file) {
      const asset = new URL('../../' + action.asset, location);
      const response = await fetch(asset);
      if (!response.ok) throw new Error('所选资料无法打开。');
      const blob = await response.blob();
      const files = new frame.contentWindow.DataTransfer();
      files.items.add(new frame.contentWindow.File([blob], asset.pathname.split('/').at(-1), {type: 'image/png'}));
      element.files = files.files;
      element.dispatchEvent(new frame.contentWindow.Event('change', {bubbles: true}));
    } else if (action.fill) {
      element.value = action.value;
      element.dispatchEvent(new frame.contentWindow.Event('input', { bubbles: true }));
      element.dispatchEvent(new frame.contentWindow.Event('change', { bubbles: true }));
    } else element.click();
    await nextTick();
  }
  if (screen.afterRoute) {
    const {ready, route} = screen.afterRoute;
    await waitFor(doc, () => doc.querySelector(ready));
    pages.open(route);
    await nextTick();
  }
  if (screen.expect) {
    progress.errorAt = screen.expect;
    await waitFor(doc, () => doc.body.innerText.includes(screen.expect));
  }
  await nextTick();
  await Promise.all(doc.getAnimations().filter(animation =>
    animation.effect?.getComputedTiming().iterations !== Infinity
  ).map(animation => animation.finished.catch(() => {})));
  delete progress.errorAt;
}

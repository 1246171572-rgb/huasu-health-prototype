import {modules, mineSections} from './screen-manifests.mjs';
import {renderModuleReview, reviewPoster} from './review-board.mjs';
import {sharedScreens} from './shared-screens.mjs';

const sizes = await fetch('./screens/sizes.json?v=20261208-patient-map', {cache: 'no-cache'}).then(response => response.json());
const available = screens => screens.filter(screen => screen.mapOnly || screen.liveOnly ||
  sharedScreens.has(screen.id) || Object.hasOwn(sizes, reviewPoster(screen, sizes)));
const mineHiddenRoots = new Set([
  'acc-settings', 'acc-settings-visitor', 'acc-care', 'acc-team',
  'acc-archive', 'acc-family', 'acc-messages',
  'acc-trend-glucose', 'acc-trend-after-meal', 'acc-quarterly', 'acc-stage-reports',
  'health-archive', 'health-reports', 'health-metrics', 'health-constitution',
  'health-assessment', 'health-care', 'health-medication', 'health-conditioning',
  'svc-accompany-booking-visitor', 'svc-order-checkout',
  'svc-orders-pay', 'svc-orders-ship', 'svc-orders-pickup', 'svc-orders-cancelled',
  'svc-appointments-upcoming', 'svc-appointments-complete', 'svc-appointments-cancelled',
  'svc-appointment-select-place',
]);
const nav = document.querySelector('.sections-nav');
const host = document.querySelector('.canvas-scroll');
const tabs = document.querySelector('.module-tabs');

for (const {id, title} of modules) {
  const tab = document.createElement('a');
  tab.id = 'tab-' + id;
  tab.href = '#' + id;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'module-panel');
  tab.textContent = title;
  tabs.append(tab);
}

tabs.addEventListener('keydown', event => {
  const items = [...tabs.children];
  const current = items.indexOf(event.target);
  const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  if (current < 0 || step === undefined) return;
  event.preventDefault();
  const next = items[(current + step + items.length) % items.length];
  next.focus();
  next.click();
});

let activeId;
let request = 0;
async function showModule(id) {
  const current = ++request;
  if (activeId === id) return;
  const selected = modules.find(module => module.id === id);
  const body = document.createDocumentFragment();
  const shortcuts = document.createDocumentFragment();
  let layout;
  if (selected.screens) {
    const screens = available(await selected.screens()).filter(screen => !screen.archived);
    layout = renderModuleReview(body, shortcuts, id, screens, sizes);
  } else {
    const sections = await Promise.all(mineSections.map(async section => ({
      ...section, screens: available(await section.screens()),
    })));
    const candidates=sections.flatMap(section=>section.screens).filter(screen=>!screen.archived);
    const parents = new Map(candidates.map(({id, parent}) => [id, parent]));
    const reachable = id => parents.has(id) && !mineHiddenRoots.has(id) && (!parents.get(id) || reachable(parents.get(id)));
    const screens = candidates.filter(screen => reachable(screen.id));
    const priority = ['enrolled', 'acc-contact', 'acc-menu'];
    const order = screen => priority.includes(screen.id) ? priority.indexOf(screen.id) : priority.length;
    screens.sort((a, b) => order(a) - order(b));
    layout = renderModuleReview(body, shortcuts, id, screens, sizes);
  }
  if (current !== request) return;
  activeId = id;
  for (const tab of tabs.children) tab.setAttribute('aria-selected', String(tab.id === 'tab-' + id));
  host.setAttribute('aria-labelledby', 'tab-' + id);
  host.classList.add('single-module');
  host.replaceChildren(body);
  nav.replaceChildren(shortcuts);
  layout?.();
  host.scrollLeft = 0;
  window.scrollTo(0, 0);
}

async function openFromHash() {
  const hash = location.hash.slice(1);
  const [module, target] = hash.split('/');
  if (modules.some(item => item.id === module)) {
    await showModule(module);
    if (location.hash.slice(1) !== hash) return;
    host.querySelector('[data-located]')?.removeAttribute('data-located');
    const node = target && (document.getElementById('screen-' + target) || document.getElementById(target));
    const group = node && node.closest('.review-section')?.id;
    for (const link of nav.querySelectorAll('.review-shortcut')) {
      if (group && link.hash === '#' + module + '/' + group) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (node) {
      node.setAttribute('data-located', '');
      node.scrollIntoView({block:'start', inline:'nearest'});
    }
  } else if (!activeId) {
    await showModule('mine');
    document.getElementById(hash)?.scrollIntoView();
  }
}

document.addEventListener('click', event => {
  const anchor = event.target.closest('.review-shortcut, .review-source, .review-shared-target');
  if (anchor && anchor.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openFromHash();
  }
});

window.addEventListener('hashchange', openFromHash);
await openFromHash();

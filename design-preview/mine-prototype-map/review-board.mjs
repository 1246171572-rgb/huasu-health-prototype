import {sharedScreens} from './shared-screens.mjs';
import {appendCrossReferences} from '../cross-client-relations.mjs';

const groups = {
  mine: [
    ['overview', '首页与对话', 'enrolled', 'acc-menu', 'acc-contact', 'acc-chat', 'acc-plus', 'acc-catalog', 'acc-intro', 'acc-doctor', 'acc-chat-*'],
    ['core', '登录与个人详细信息', 'visitor', 'signed-out', 'register', 'login', 'profile'],
    ['health', '方案与健康报告', 'acc-plan', 'acc-assessments', 'acc-score', 'acc-trends', 'acc-score-share', 'acc-indicator-share', 'health-*'],
    ['devices', '设备与积分', 'acc-ring', 'acc-points', 'svc-my-devices*', 'svc-my-device-*', 'svc-device-*', 'svc-points'],
    ['services', '订单与服务', 'svc-*', 'acc-learning', 'acc-help'],
    ['account', '资料、家庭与设置', 'acc-family-reports-*'],
  ],
  home: [
    ['dialogue', '首页与对话'],
    ['archive', '建档与评估', 'wk-profile-start', 'wk-profile-read', 'wk-baseline-edit'],
    ['reports', '报告上传与查看', 'wk-capture'],
    ['detection', '健康检测', 'wk-detection-cards', 'wk-detection-projects'],
    ['plans', '标准方案', 'wk-standards'],
  ],
  management: [
    ['overview', '首页与对话'],
    ['no-plan', '未生成方案', 'care-new'],
    ['plan', '方案内容', 'care-plan', 'care-from-chat'],
    ['schedules', '执行与随访', 'care-execution', 'care-followup-plan'],
    ['reports', '评估报告与指标', 'care-score*', 'care-report-*', 'care-metric*', 'care-history-medical'],
    ['plans', '方案参考与历史', 'care-standard-review-example', 'care-history-home'],
    ['service', '服务权益', 'care-rights', 'care-recommended'],
  ],
  checkin: [
    ['overview', '首页与对话'],
    ['tasks', '今日待办', 'checkin-today'],
    ['history', '打卡记录', 'checkin-history', 'checkin-select-day'],
    ['activities', '日常福利', 'checkin-welfare'],
    ['points', '积分与换购', 'checkin-points', 'checkin-gifts', 'checkin-lottery'],
  ],
  shop: [
    ['overview', '首页与对话'],
    ['catalog', '商品与服务包', 'shop-category-*'],
    ['orders', '历史订单', 'shop-orders'],
    ['gifts', '积分换购', 'shop-gifts'],
  ],
};

const svgNS = 'http://www.w3.org/2000/svg';
const cardWidth = 172;
const columnGap = 48;
const rowGap = 18;
const inset = 10;
const icon = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 3H13v4.5M13 3 7 9m4.5.5V13H3V4.5h3.5"/></svg>';

export const reviewHash = (module, id) => id ? '#' + module + '/' + id : '#' + module;
const prefixes = new Map([['wk','home'], ['care','management'], ['checkin','checkin'], ['shop','shop']]);
export const reviewModule = id => prefixes.get(id.split('-')[0]) || 'mine';
export const reviewImage = id => 'screens/' + id + (id.endsWith('-20261204')?'.jpg':'.webp') + '?v=20261204-report-map';
export const reviewPoster = (screen, sizes) => screen.mapOnly || screen.liveOnly ? null :
  screen.poster || (Object.hasOwn(sizes, screen.id + '-current') ? screen.id + '-current' : screen.id);
export function shareLink(address) {
  const shareCode = new URLSearchParams(location.search).get('sharecode');
  const url = new URL(address, location.href);
  if (shareCode) url.searchParams.set('sharecode', shareCode);
  return url;
}
export const reviewPreview = (id, image = false) => shareLink('preview.html?view=' + id + (image ? '&mode=image' : '')).href;

function appendEntry(container, screen) {
  if (!screen.entryLabel) return;
  const entry = document.createElement('small');
  entry.className = 'review-entry';
  entry.textContent = '入口：' + screen.entryLabel;
  container.append(entry);
}

export function addSharedLinks(card, screen, preview) {
  const {id, title, status} = screen;
  const target = sharedScreens.get(id);
  card.classList.add('review-shared');
  card.dataset.shared = target;

  const open = document.createElement('a');
  open.className = 'review-shared-title';
  open.href = preview;
  open.target = '_blank';
  open.rel = 'noopener';
  open.textContent = title;
  open.setAttribute('aria-label', [title, status, '打开原型'].filter(Boolean).join(' · '));
  card.append(open);
  if (status) {
    const detail = document.createElement('small');
    detail.textContent = status;
    card.append(detail);
  }
  appendEntry(card, screen);

  const locate = document.createElement('a');
  locate.className = 'review-shared-target';
  locate.href = reviewHash(reviewModule(target) || 'mine', target);
  locate.textContent = '查看共用图';
  locate.setAttribute('aria-label', title + ' · 查看共用图');
  card.append(locate);
}

function sectionFor(screen, byId, sections) {
  for (let node = screen; node; node = byId.get(node.parent)) {
    const section = sections.find(([, , ...roots]) => roots.some(root =>
      root.endsWith('*') ? node.id.startsWith(root.slice(0, -1)) : node.id === root));
    if (section) return section[0];
  }
  return sections[0][0];
}

function createCard(screen, module, sizes, upstream, eager) {
  const {id, title, status} = screen;
  const card = document.createElement('article');
  card.className = 'review-card';
  card.id = 'screen-' + id;
  card.dataset.screen = id;

  if (upstream) {
    const source = document.createElement('a');
    source.className = 'review-source';
    source.href = reviewHash(module, upstream.id);
    source.textContent = [upstream.title, upstream.status].filter(Boolean).join(' · ');
    source.setAttribute('aria-label', '定位来源页面 · ' + upstream.title);
    card.append(source);
  }

  if (sharedScreens.has(id)) {
    addSharedLinks(card, screen, reviewPreview(id));
    appendCrossReferences(card, 'patient', id);
    return card;
  }

  const preview = document.createElement('a');
  preview.className = 'review-open';
  preview.href = reviewPreview(id);
  preview.target = '_blank';
  preview.rel = 'noopener';
  preview.setAttribute('aria-label', [title, status, '打开原型'].filter(Boolean).join(' · '));
  const caption = document.createElement('span');
  caption.className = 'review-caption';
  const heading = document.createElement('strong');
  heading.textContent = title;
  caption.append(heading);
  if (status) {
    const detail = document.createElement('small');
    detail.textContent = status;
    caption.append(detail);
  }
  appendEntry(caption, screen);
  if (screen.note) {
    const note = document.createElement('small');
    note.textContent = screen.note;
    caption.append(note);
  }
  if (screen.mapOnly) {
    card.append(caption);
    appendCrossReferences(card, 'patient', id);
    return card;
  }
  preview.append(caption);
  const asset = reviewPoster(screen, sizes);
  if (asset) {
    const image = new Image(390, sizes[asset]);
    image.src = reviewImage(asset);
    image.loading = eager ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.draggable = false;
    image.alt = '';
    preview.append(image);
  }

  const actions = document.createElement('div');
  actions.className = 'review-actions';
  const full = document.createElement('a');
  full.href = reviewPreview(id, true);
  full.target = '_blank';
  full.rel = 'noopener';
  full.textContent = '查看原图';
  full.setAttribute('aria-label', title + ' · 查看原图');
  const open = preview.cloneNode(false);
  open.className = 'review-open-link';
  open.innerHTML = '打开原型' + icon;
  if (asset) actions.append(full);
  actions.append(open);
  card.append(preview, actions);
  appendCrossReferences(card, 'patient', id);
  return card;
}

function renderFlow(container, root, children, byId, module, sizes, priority) {
  const surface = document.createElement('div');
  surface.className = 'review-flow';
  const canvas = document.createElement('div');
  canvas.className = 'review-tree';
  const edges = document.createElementNS(svgNS, 'svg');
  edges.classList.add('edges');
  edges.setAttribute('aria-hidden', 'true');
  canvas.append(edges);
  const nodes = [];
  function add(screen, depth) {
    const card = createCard(screen, module, sizes, depth === 0 ? byId.get(screen.parent) : null, priority.remaining-- > 0);
    canvas.append(card);
    nodes.push({screen, card, depth});
    children.get(screen.id)?.forEach(child => add(child, depth + 1));
  }
  add(root, 0);
  surface.append(canvas);
  container.append(surface);
  return () => {
    edges.replaceChildren();
    const bottom = [];
    const points = new Map();
    const heights = nodes.map(({card}) => card.offsetHeight);
    nodes.forEach(({screen, card, depth}, index) => {
      const parent = points.get(screen.parent);
      const x = inset + depth * (cardWidth + columnGap);
      const y = Math.max(bottom[depth] || inset, parent?.y ?? inset);
      const height = heights[index];
      const port = y + Math.min(height / 2, 116);
      Object.assign(card.style, {left:x + 'px', top:y + 'px'});
      bottom[depth] = y + height + rowGap;
      points.set(screen.id, {x, y, port});
      if (!parent) return;
      const start = parent.x + cardWidth, end = x - 2, mid = (start + end) / 2;
      const edge = document.createElementNS(svgNS, 'path');
      edge.setAttribute('class', 'edge');
      edge.setAttribute('d', `M${start} ${parent.port} C${mid} ${parent.port}, ${mid} ${port}, ${end} ${port}`);
      edge.setAttribute('marker-end', 'url(#end)');
      edges.append(edge);
    });
    const width = inset * 2 + bottom.length * cardWidth + (bottom.length - 1) * columnGap;
    const height = Math.max(...bottom) - rowGap + inset;
    Object.assign(canvas.style, {width:width + 'px', height:height + 'px'});
    edges.setAttribute('width', width);
    edges.setAttribute('height', height);
  };
}

export function renderModuleReview(body, shortcuts, module, screens, sizes) {
  const sections = groups[module];
  const byId = new Map(screens.map(screen => [screen.id, screen]));
  const membership = new Map(screens.map(screen => [screen.id, sectionFor(screen, byId, sections)]));
  const place = [];
  const priority = {remaining: 10};
  for (const [key, title] of sections) {
    const list = screens.filter(screen => membership.get(screen.id) === key);
    if (list.length === 0) continue;
    const id = 'group-' + key;
    const shortcut = document.createElement('a');
    shortcut.className = 'review-shortcut';
    shortcut.href = reviewHash(module, id);
    shortcut.textContent = title;
    shortcuts.append(shortcut);

    const section = document.createElement('section');
    section.className = 'review-section';
    section.id = id;
    const heading = document.createElement('h2');
    heading.textContent = title;
    const flows = document.createElement('div');
    flows.className = 'review-flows';
    const children = new Map();
    for (const screen of list) {
      if (membership.get(screen.parent) !== key) continue;
      if (!children.has(screen.parent)) children.set(screen.parent, []);
      children.get(screen.parent).push(screen);
    }
    // Keep large fan-outs side by side. The source link retains the parent of each detached branch.
    const linked = new Set();
    for (const [parent, siblings] of children) {
      const visible = siblings.length > 3 ? siblings.slice(0, 2) : siblings;
      children.set(parent, visible);
      visible.forEach(child => linked.add(child.id));
    }
    function limitColumns(screen, depth = 0) {
      const branch = children.get(screen.id) || [];
      if (depth === 2) children.set(screen.id, []);
      branch.forEach(child => limitColumns(child, depth === 2 ? 0 : depth + 1));
    }
    list.filter(screen => !linked.has(screen.id)).forEach(screen => limitColumns(screen));
    linked.clear();
    for (const branch of children.values()) branch.forEach(screen => linked.add(screen.id));
    for (const root of list.filter(screen => !linked.has(screen.id))) {
      place.push(renderFlow(flows, root, children, byId, module, sizes, priority));
    }
    section.append(heading, flows);
    body.append(section);
  }
  let frame;
  const layout = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => place.forEach(position => position()));
  };
  for (const image of body.querySelectorAll('img')) image.addEventListener('load', layout, {once: true});
  for (const details of body.querySelectorAll('.cross-relations')) details.addEventListener('toggle', layout);
  return () => place.forEach(position => position());
}

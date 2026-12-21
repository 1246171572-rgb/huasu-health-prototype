import {groups,boardHash,screenURL,imageURL,screens} from './catalog.mjs';
import {appendCrossReferences} from '../cross-client-relations.mjs';

const sizes = await fetch('./screens/sizes.json?v=20261208-pc-map', {cache: 'no-cache'}).then(response => {
  if (!response.ok) throw Error('缩略图未载入。');
  return response.json();
});
const tabs = document.querySelector('.module-tabs');
const menu = document.querySelector('.sections-nav');
const board = document.querySelector('#board');
const link = (label, href) => Object.assign(document.createElement('a'), {textContent: label, href});
const svg = name => document.createElementNS('http://www.w3.org/2000/svg', name);
const start = 14, cardWidth = 246, step = 300, rowGap = 16;
let activeGroup;

function card(node) {
  const article = document.createElement('article');
  article.className = 'screen';
  article.id = 'page-' + node.id;
  article.dataset.screen = node.id;
  const open = link('', screenURL(node.id));
  open.className = 'open-page';
  open.target = '_blank';
  open.rel = 'noopener';
  open.setAttribute('aria-label', '打开原型 · ' + node.title);
  const title = document.createElement('strong');
  title.textContent = node.title;
  open.append(title);
  if (node.transition) {
    const label = document.createElement('small');
    label.textContent = '入口：' + node.transition;
    open.append(label);
  }
  const size = sizes[node.id];
  if (size) {
    const image = new Image(size.width, size.height);
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = imageURL(node.id, size);
    open.append(image);
  }
  article.append(open);
  const actions = document.createElement('div');
  actions.className = 'actions';
  if (size) {
    const original = link('查看原图', screenURL(node.id, true));
    original.target = '_blank';
    original.rel = 'noopener';
    actions.append(original);
  }
  const live = link('打开原型 ↗', open.href);
  live.target = '_blank';
  live.rel = 'noopener';
  actions.append(live);
  article.append(actions);
  appendCrossReferences(article, 'pc', node.id);
  return article;
}

function draw(section, group) {
  const block = document.createElement('section');
  block.id = 'menu-' + section.id;
  const heading = document.createElement('h2');
  heading.textContent = section.title;
  const scroll = document.createElement('div');
  scroll.className = 'graph-scroll';
  const graph = document.createElement('div');
  graph.className = 'graph';
  const edges = svg('svg');
  edges.classList.add('edges');
  edges.setAttribute('aria-hidden', 'true');
  graph.append(edges);
  scroll.append(graph);
  block.append(heading, scroll);
  board.append(block);

  const children = new Map();
  for (const node of section.nodes) {
    const siblings = children.get(node.parent) || [];
    siblings.push(node);
    children.set(node.parent, siblings);
  }
  const bottoms = [];
  const cards = new Map();
  function place(node, depth, parent) {
    let el = cards.get(node.id);
    if (!el) {
      el = card(node);
      graph.append(el);
      cards.set(node.id, el);
    }
    const x = start + depth * step;
    const y = Math.max(bottoms[depth] || start, parent?.y || start);
    Object.assign(el.style, {left: x + 'px', top: y + 'px'});
    bottoms[depth] = y + el.offsetHeight + rowGap;
    const port = y + Math.min(86, el.offsetHeight / 2);
    if (parent) {
      const x1 = parent.x + cardWidth, x2 = x - 3, mid = (x1 + x2) / 2;
      const path = svg('path');
      path.setAttribute('d', `M${x1} ${parent.port} C${mid} ${parent.port} ${mid} ${port} ${x2} ${port}`);
      path.setAttribute('marker-end', 'url(#arrow)');
      edges.append(path);
    }
    children.get(node.id)?.forEach(child => place(child, depth + 1, {x, y, port}));
  }
  const layout = () => {
    bottoms.length = 0;
    edges.replaceChildren();
    children.get(undefined)?.forEach(node => place(node, 0));
    graph.style.width = (start * 2 + cardWidth + step * (bottoms.length - 1)) + 'px';
    graph.style.height = Math.max(...bottoms) + 'px';
  };
  graph.addEventListener('toggle', layout, true);
  layout();
  const jump = link(section.title, boardHash(group.id, section.id === section.nodes[0].id ? section.nodes[0].id : section.id));
  jump.dataset.section = section.id;
  menu.append(jump);
}

for (const group of groups) {
  const tab = link(group.title, boardHash(group.id));
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'board');
  tab.dataset.module = group.id;
  tabs.append(tab);
}
tabs.addEventListener('keydown', event => {
  const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  const links = [...tabs.children];
  const index = links.indexOf(event.target);
  if (!step || index < 0) return;
  event.preventDefault();
  const next = links[(index + step + links.length) % links.length];
  next.focus();
  next.click();
});

function render() {
  const [module, focus] = location.hash.slice(1).split('/').map(part => decodeURIComponent(part));
  const group = groups.find(item => item.id === module) || groups[0];
  if (activeGroup !== group.id) {
    board.replaceChildren();
    menu.replaceChildren();
    for (const tab of tabs.children) tab.setAttribute('aria-selected', String(tab.dataset.module === group.id));
    group.sections.forEach(section => draw(section, group));
    activeGroup = group.id;
    window.scrollTo(0, 0);
  }
  board.querySelector('[data-located]')?.removeAttribute('data-located');
  const target = screens.has(focus) ? document.getElementById('page-' + focus) : focus && document.getElementById('menu-' + focus);
  const section = screens.get(focus)?.section || (target ? focus : null);
  for (const item of menu.children) {
    if (item.dataset.section === section) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  }
  if (target) {
    target.setAttribute('data-located', '');
    target.scrollIntoView({block: 'start', inline: 'nearest'});
  }
}
window.addEventListener('hashchange', render);
menu.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (anchor?.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    render();
  }
});
render();

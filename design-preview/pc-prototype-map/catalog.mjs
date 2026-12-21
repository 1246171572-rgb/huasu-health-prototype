import {PC_MENU_GROUPS} from '../../pc-navigation.mjs';
import {careScreens} from './care-screens.mjs';
import {configScreens} from './config-screens.mjs';
import {operationsScreens} from './operations-screens.mjs';

export const groups = PC_MENU_GROUPS.map(group => ({
  id: group.id,
  title: group.label,
  sections: (group.children || [[group.route, group.label]]).map(([route, title]) => {
    const leaves = items => items.flatMap(item => group.subgroups?.[item[0]] ? leaves(group.subgroups[item[0]]) : [item]);
    const items = leaves([[route, title]]);
    const root = items[0][0];
    return {
      id: route, title, nodes: items.map(([id, name], index) => ({
        id, title: name, route: id, ...(index ? {parent: root, transition: name} : {}),
      })),
    };
  }),
}));

const sections = groups.flatMap(group => group.sections.map(section => ({group, section})));
const ownership = new Map(sections.flatMap(owner => owner.section.nodes.map(node => [node.id, owner])));
let extras = [...careScreens, ...configScreens, ...operationsScreens];
while (extras.length) {
  const next = [];
  for (const node of extras) {
    const owner = ownership.get(node.parent);
    if (!owner) { next.push(node); continue; }
    owner.section.nodes.push(node);
    ownership.set(node.id, owner);
  }
  if (next.length === extras.length) throw Error('PC 画布缺少上级页面：' + next.map(node => node.parent).join('、'));
  extras = next;
}

export const screens = new Map(sections.flatMap(({group, section}) =>
  section.nodes.map(node => [node.id, {...node, group: group.id, section: section.id}])));
export const imageName = id => id.replace(/[^a-z\d-]+/gi, '_');
export const imageURL = (id, size) => './screens/' + (size?.file || imageName(id) + '.webp');
export const boardHash = (group, id) => '#' + [group, id].filter(Boolean).map(encodeURIComponent).join('/');
export const screenURL = (id, image = false) => './screen.html?view=' + encodeURIComponent(id) + (image ? '&mode=image' : '');

export function openInstructions(id) {
  const node = screens.get(id);
  if (!node) throw Error('页面入口不存在。');
  const parent = node.parent && screens.get(node.parent);
  const inherited = parent ? openInstructions(parent.id) : {role: 'admin'};
  const base = node.route ? {route: node.route, steps: []} : inherited;
  return {route: base.route, steps: [...base.steps, ...(node.steps || [])], role: node.role || inherited.role};
}

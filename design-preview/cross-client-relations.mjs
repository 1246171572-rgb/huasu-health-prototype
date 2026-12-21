import {pageEndpoints, pageRelations} from './cross-client-relations-data.mjs';

const index = {patient: new Map(), pc: new Map()};
for (const relation of pageRelations) {
  for (const side of ['patient', 'pc']) {
    for (const id of relation[side]) {
      if (!index[side].has(id)) index[side].set(id, []);
      index[side].get(id).push(relation);
    }
  }
}

export const referencesFor = (side, id) => index[side].get(id) || [];

export function counterpartURL(side, id) {
  const [module] = pageEndpoints[side][id];
  const directory = side === 'patient' ? 'mine-prototype-map' : 'pc-prototype-map';
  const url = new URL('./' + directory + '/index.html', import.meta.url);
  url.hash = [module, id].map(encodeURIComponent).join('/');
  return url;
}

export function appendCrossReferences(card, side, id) {
  const relations = referencesFor(side, id);
  if (!relations.length) return;
  const other = side === 'patient' ? 'pc' : 'patient';
  const targetIds = new Set(relations.flatMap(relation => relation[other]));
  const details = document.createElement('details');
  details.className = 'cross-relations';
  details.dataset.crossSource = id;
  const summary = document.createElement('summary');
  summary.textContent = targetIds.size
    ? (other === 'pc' ? 'PC 对应' : '患者端对应') + ' · ' + targetIds.size
    : relations[0].kind;
  details.append(summary);
  const body = document.createElement('div');
  body.className = 'cross-relations-body';
  for (const relation of relations) {
    const section = document.createElement('div');
    section.className = 'cross-relation-group';
    const heading = document.createElement('strong');
    heading.textContent = relation.kind + ' · ' + relation.title;
    const note = document.createElement('p');
    note.textContent = relation.note;
    section.append(heading, note);
    for (const target of relation[other]) {
      const [, title, context] = pageEndpoints[other][target];
      const label = context ? title + ' · ' + context : title;
      const link = document.createElement('a');
      const url = counterpartURL(other, target);
      const shareCode = new URLSearchParams(location.search).get('sharecode');
      if (shareCode) url.searchParams.set('sharecode', shareCode);
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.dataset.crossTarget = target;
      link.dataset.crossSide = other;
      link.dataset.crossRelation = relation.id;
      link.textContent = label + ' ↗';
      link.setAttribute('aria-label', (other === 'pc' ? '定位PC画布：' : '定位患者端画布：') + label);
      section.append(link);
    }
    body.append(section);
  }
  details.append(body);
  card.append(details);
}

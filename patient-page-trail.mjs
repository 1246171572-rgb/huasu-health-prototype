const marker = 'patientPage';
const pageInstance = Math.random().toString(36).slice(2);
let sequence = 0;
const parents = new Map();

function isWithin(id, parent) {
  for (let current = id; current; current = parents.get(current)) {
    if (current === parent) return true;
  }
  return false;
}

export function usePatientPageTrail(content, onExit) {
  const {ref, nextTick, onMounted, onBeforeUnmount} = window.Vue;
  const visible = ref(false), route = ref(''), depth = ref(0);
  let id, frames = [], afterExit;

  function show(index) {
    depth.value = index;
    route.value = frames[index].route;
    visible.value = true;
    nextTick(() => { if (content.value) content.value.scrollTop = frames[index]?.scroll || 0; });
  }

  function push(target) {
    const current = history.state?.[marker];
    const index = visible.value && current?.id === id ? current.index + 1 : 0;
    if (index) frames[index - 1].scroll = content.value?.scrollTop || 0;
    else {
      if (id) parents.delete(id);
      id = `${pageInstance}-${++sequence}`;
      parents.set(id, current?.id);
    }
    frames = [...frames.slice(0, index), {route: target, scroll: 0}];
    history.pushState({...history.state, [marker]: {id, index}}, '');
    show(index);
  }

  function openTrail(targets, scroll = 0) {
    for (const target of targets) push(target);
    frames[depth.value].scroll = scroll;
    show(depth.value);
  }

  function leave(callback = onExit) {
    const current = history.state?.[marker];
    if (visible.value && current?.id === id) {
      if (afterExit) return;
      afterExit = callback;
      history.go(-current.index - 1);
    } else {
      visible.value = false;
      callback?.();
    }
  }

  function back() {
    if (!visible.value || afterExit) return;
    if (history.state?.[marker]?.id === id) history.back();
    else leave();
  }

  function go(target) {
    if (target === route.value && visible.value) return;
    const previous = frames.slice(0, depth.value).findLastIndex(frame => frame.route === target);
    if (visible.value && previous >= 0 && history.state?.[marker]?.id === id) {
      history.go(previous - depth.value);
    } else push(target);
  }

  function handlePop(event) {
    const entry = event.state?.[marker];
    if (entry && entry.id === id && frames[entry.index]) {
      if (visible.value && frames[depth.value]) frames[depth.value].scroll = content.value?.scrollTop || 0;
      show(entry.index);
    } else if (visible.value && id && !isWithin(entry?.id, id)) {
      const callback = afterExit || onExit;
      afterExit = undefined;
      visible.value = false;
      callback?.();
    }
  }

  onMounted(() => window.addEventListener('popstate', handlePop));
  onBeforeUnmount(() => {
    window.removeEventListener('popstate', handlePop);
    parents.delete(id);
  });
  return {
    visible, route, depth, go, back, leave, openTrail,
    snapshot: () => ({routes: frames.slice(0, depth.value + 1).map(frame => frame.route), scroll: content.value?.scrollTop || 0}),
  };
}

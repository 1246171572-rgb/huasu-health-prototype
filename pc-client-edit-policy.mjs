// Archive views are read-only; standalone customer business tabs own editing.
export function isClientArchiveReadonly(route=''){
 const path=String(route).replace(/^#/,'').split('?')[0];
 return /^client\/[^/]+\/(?:basic-info|details|overview|operation-log|(?:archive|plan)(?:\/preview)?)$/.test(path);
}

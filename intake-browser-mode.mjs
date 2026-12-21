export const browserIntakeMode = () => typeof location !== 'undefined' &&
  (new URLSearchParams(location.search).get('intakeStorage') === 'browser' ||
    /\/(patient|workbench)\.html$/.test(location.pathname || ''));

export const localIntakePreview = (page = globalThis.location) => Boolean(page &&
  ['127.0.0.1','localhost','[::1]'].includes(page.hostname) && ['8788','8793'].includes(page.port));

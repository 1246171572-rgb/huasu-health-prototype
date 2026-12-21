export function localHealthEnabled(page = globalThis.location) {
  if (!page || page.port !== '8792' || !['127.0.0.1', 'localhost', '[::1]'].includes(page.hostname)) return false;
  const params = new URLSearchParams(page.search);
  return params.get('intakeStorage') !== 'browser' && !params.has('previewState') && !params.has('patient');
}

export async function localHealthRequest(path, { method = 'GET', body, patientId } = {}) {
  const response = await fetch('/api/local-health/' + path, {
    method,
    credentials: 'same-origin',
    headers: {
      ...(patientId ? { 'X-Local-Health-Patient': patientId } : {}),
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (response.status === 204) return null;
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw Object.assign(new Error('暂时无法读取本人资料，请稍后再试。'), {
    status: response.status,
  });
  return payload?.data;
}

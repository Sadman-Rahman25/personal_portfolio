export const VIEWS = ['research', 'industry'];
export const DEFAULT_VIEW = 'research';

export function parseView(search) {
  const value = (new URLSearchParams(search).get('view') || '').toLowerCase();
  return VIEWS.includes(value) ? value : DEFAULT_VIEW;
}

export function withView(search, view) {
  const params = new URLSearchParams(search);
  if (view === DEFAULT_VIEW) params.delete('view');
  else params.set('view', view);
  const next = params.toString();
  return next ? `?${next}` : '';
}

export const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
const key = 'investee:scroll:' + window.location.pathname;

function readPosition() {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
}

const saved = isReload ? readPosition() : null;
if (Number.isFinite(saved?.y) && history.scrollRestoration === 'auto') {
  // React mounts asynchronously. Avoid competing with a second browser restore.
  history.scrollRestoration = 'manual';
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => { history.scrollRestoration = 'auto'; });
  }, { once: true });
}

export function rememberPosition() {
  function save() {
    const y = Math.max(0, window.scrollY);
    const header = document.querySelector('.site-header')?.offsetHeight ?? 0;
    const position = { y };
    // Keep the same place within a section if content above it changes height.
    for (const node of document.querySelectorAll('main > section[id], .legal-section__title[id]')) {
      const top = node.getBoundingClientRect().top;
      if (top > header) break;
      position.id = node.id;
      position.top = top;
    }
    try {
      sessionStorage.setItem(key, JSON.stringify(position));
    } catch {
      // Storage may be blocked. In that case the browser retains control.
    }
  }

  function saveWhenHidden() {
    if (document.hidden) save();
  }
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', saveWhenHidden);
  return () => {
    window.removeEventListener('pagehide', save);
    document.removeEventListener('visibilitychange', saveWhenHidden);
  };
}

export function restorePosition() {
  if (!Number.isFinite(saved?.y)) return;
  const anchor = saved.id && document.getElementById(saved.id);
  function restore() {
    const top = anchor && saved.y > 0 && Number.isFinite(saved.top)
      ? window.scrollY + anchor.getBoundingClientRect().top - saved.top
      : saved.y;
    window.scrollTo({ top, behavior: 'instant' });
  }

  restore();
  // Correct for font reflow only if the reader hasn't already moved on.
  const initialY = window.scrollY;
  let cancelled = false;
  document.fonts?.ready.then(() => {
    if (!cancelled && window.scrollY === initialY) restore();
  });
  return () => { cancelled = true; };
}

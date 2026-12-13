// SPDX-License-Identifier: Apache-2.0. Optoria keyboard model for radio groups, tab lists and toolbars:
// one Tab stop per group (roving tabindex), arrow keys / Home / End move and select (WAI-ARIA APG).
const GROUPS = '[role="radiogroup"], [role="tablist"], [role="toolbar"]';
const ITEM = '[role="radio"], [role="tab"]';

function items(group) {
  return [...group.querySelectorAll(ITEM)].filter(el => el.closest(GROUPS) === group && !el.disabled);
}

function sync(group) {
  const list = items(group);
  if (!list.length) return;
  const on = list.find(el => el.getAttribute('aria-checked') === 'true' || el.getAttribute('aria-selected') === 'true') || list[0];
  for (const el of list) {
    const want = el === on ? '0' : '-1';
    if (el.getAttribute('tabindex') !== want) el.setAttribute('tabindex', want);
  }
}

function syncAll(root) {
  const scope = root && root.querySelectorAll ? root : document;
  if (scope.matches && scope.matches(GROUPS)) sync(scope);
  scope.querySelectorAll(GROUPS).forEach(sync);
  const up = scope.closest && scope.closest(GROUPS);
  if (up) sync(up);
}

function onKey(e) {
  const el = e.target;
  if (!el || !el.matches || !el.matches(ITEM) || e.altKey || e.ctrlKey || e.metaKey) return;
  const group = el.closest(GROUPS);
  if (!group) return;
  const rtl = getComputedStyle(group).direction === 'rtl';
  const list = items(group);
  const i = list.indexOf(el);
  let n = -1;
  switch (e.key) {
    case 'ArrowRight': n = rtl ? i - 1 : i + 1; break;
    case 'ArrowLeft': n = rtl ? i + 1 : i - 1; break;
    case 'ArrowDown': n = i + 1; break;
    case 'ArrowUp': n = i - 1; break;
    case 'Home': n = 0; break;
    case 'End': n = list.length - 1; break;
    default: return;
  }
  e.preventDefault();
  n = (n + list.length) % list.length;
  const next = list[n];
  next.focus();
  if (next !== el) next.click();
}

let started = false;
/** Install once: delegated key handling plus a MutationObserver that keeps tabindex in step with the selected item. */
export function installRoving() {
  if (started || typeof document === 'undefined') return;
  started = true;
  document.addEventListener('keydown', onKey);
  syncAll(document);
  new MutationObserver(records => {
    const seen = new Set();
    for (const r of records) {
      const node = r.target;
      const g = node.closest ? node.closest(GROUPS) : null;
      if (g) seen.add(g);
      if (r.type === 'childList') r.addedNodes.forEach(a => { if (a.nodeType === 1) { if (a.matches(GROUPS)) seen.add(a); a.querySelectorAll(GROUPS).forEach(x => seen.add(x)); } });
    }
    seen.forEach(sync);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-checked', 'aria-selected', 'disabled'] });
}

(() => {
  'use strict';
  const board = document.querySelector('[data-market-example]');
  if (!board) return;
  const live = board.querySelector('[data-live-count]');
  const pending = board.querySelector('[data-pending-count]');
  const reset = board.querySelector('[data-market-reset]');
  const status = board.querySelector('[role="status"]');
  const rows = Array.from(board.querySelectorAll('[data-market-row]'), row => {
    const action = row.querySelector('[data-market-action]');
    const detail = row.querySelector('[data-market-detail]');
    return {
      action, detail, label: action.textContent, original: detail.textContent,
      model: row.querySelector('h4').textContent, delta: Number(row.dataset.marketRow)
    };
  });
  function render(message) {
    const complete = rows.filter(row => row.action.disabled);
    const count = complete.reduce((total, row) => total + row.delta, 200);
    const remaining = rows.length - complete.length;
    live.textContent = count + ' live';
    pending.textContent = remaining ? remaining + ' to review' : 'Up to date';
    reset.disabled = !complete.length;
    status.textContent = message ? message + ' ' + live.textContent + '. ' + pending.textContent + '.' : '';
  }
  for (const row of rows) {
    row.action.disabled = false;
    row.action.setAttribute('aria-label', row.label + ' for ' + row.model + ' in this example');
    row.action.addEventListener('click', event => {
      row.detail.textContent = row.detail.dataset.complete;
      row.action.textContent = row.action.dataset.result;
      row.action.setAttribute('aria-label', row.action.textContent + ' for ' + row.model);
      row.action.disabled = true;
      render(row.model + '. ' + row.detail.textContent);
      if (event.detail === 0) {
        const next = rows.find(item => !item.action.disabled);
        (next ? next.action : reset).focus();
      }
    });
  }
  reset.addEventListener('click', event => {
    for (const row of rows) {
      row.action.disabled = false;
      row.action.textContent = row.label;
      row.action.setAttribute('aria-label', row.label + ' for ' + row.model + ' in this example');
      row.detail.textContent = row.original;
    }
    render('Example reset.');
    if (event.detail === 0) rows[0].action.focus();
  });
  render('');
})();

// Earlier demos finish sizing after fonts load. Honour the incoming link once.
(() => {
  const section = document.querySelector('#marketplace');
  const link = section?.querySelector('.df-market-pricing');
  if (!link) return;
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    history.replaceState({ ...history.state, pricingLinkTop: link.getBoundingClientRect().top }, '');
  });
  window.addEventListener('pageshow', async event => {
    const nav = performance.getEntriesByType('navigation')[0];
    const returning = event.persisted || nav?.type === 'back_forward';
    const { pricingLinkTop, ...rest } = history.state || {};
    const restore = Number.isFinite(pricingLinkTop);
    if (restore) history.replaceState(rest, '');
    if (!restore && (returning || location.hash !== '#marketplace')) return;
    const pending = new AbortController();
    const cancel = () => pending.abort();
    for (const input of ['pointerdown', 'touchstart', 'wheel', 'keydown', 'pagehide', 'hashchange']) {
      window.addEventListener(input, cancel, { passive: true, signal: pending.signal });
    }
    await document.fonts.ready;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (pending.signal.aborted) return;
      if (restore) {
        const y = Math.min(Math.max(90, pricingLinkTop), innerHeight - link.offsetHeight);
        window.scrollBy({ top: link.getBoundingClientRect().top - y, behavior: 'instant' });
      } else if (location.hash === '#marketplace') {
        section.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      cancel();
    }));
  });
})();

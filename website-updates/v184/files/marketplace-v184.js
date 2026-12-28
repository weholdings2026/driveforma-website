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

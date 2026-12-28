(() => {
  const section = document.querySelector('#listing-time');
  const find = selector => section.querySelector(selector);
  const mode = find('#work-type');
  const rows = [...section.querySelectorAll('.task-row')];
  const chart = find('.time-bars');
  const values = [...chart.querySelectorAll('li')];
  const total = find('#total-time');
  const label = find('#time-label');
  const basis = find('#time-basis');
  const feedback = find('#time-feedback');
  const reset = find('#reset-times');
  const groups = {
    all: ['post', 'update', 'remove'],
    post: ['post'],
    existing: ['update', 'remove'],
    update: ['update'],
    remove: ['remove']
  };
  const descriptions = {
    all: find('#task-scope').textContent,
    post: 'One new post per vehicle, including review. This example excludes later changes and takedowns.',
    existing: 'One price change and one takedown per existing listing. Count only ads that need both tasks.',
    update: 'One price change per listing. Count only the vehicles with a price change.',
    remove: 'One takedown per sold vehicle. Count only the listings you remove.'
  };
  const unit = (value, noun) => value + ' ' + noun + (value === 1 ? '' : 's');
  const minutes = value => unit(value, 'minute');
  function duration(value, compact) {
    const hours = Math.floor(value / 60);
    const mins = value % 60;
    const parts = [];
    if (hours) parts.push(compact ? hours + ' h' : unit(hours, 'hour'));
    if (mins || !hours) parts.push(compact ? mins + ' min' : minutes(mins));
    return parts.join(' ');
  }
  function calculate() {
    let manual = 0, assisted = 0, invalid = false;
    for (const row of rows) {
      row.hidden = !groups[mode.value].includes(row.dataset.kind);
      if (row.hidden) continue;
      const [before, after] = row.querySelectorAll('input');
      for (const input of [before, after]) {
        const valid = input.validity.valid;
        input.setAttribute('aria-invalid', String(!valid));
        if (!valid) invalid = true;
      }
      manual += before.valueAsNumber;
      assisted += after.valueAsNumber;
    }
    find('#task-scope').textContent = descriptions[mode.value];
    chart.hidden = invalid;
    if (invalid) {
      total.textContent = '';
      label.textContent = 'Check the minutes below.';
      basis.textContent = '';
      feedback.textContent = 'Enter 0 to 120 minutes in half-minute steps for each task.';
      return;
    }
    const difference = manual - assisted;
    const magnitude = Math.abs(difference);
    const action = difference < 0 ? 'extra time' : 'time saved';
    total.textContent = duration(magnitude * 200, false);
    label.textContent = (difference < 0 ? 'extra' : 'saved') + ' across 200 vehicles';
    basis.textContent = minutes(manual) + ' by hand vs. ' + minutes(assisted) + ' with DriveForma per vehicle.';
    chart.setAttribute('aria-label', 'Estimated staff ' + action + ' by inventory size');
    chart.classList.toggle('is-extra', difference < 0);
    chart.classList.toggle('is-equal', difference === 0);
    for (const item of values) {
      item.querySelector('strong').textContent = duration(magnitude * Number(item.dataset.units), true);
    }
    feedback.textContent = difference === 0 ? 'Both approaches take the same time.' :
      minutes(magnitude) + (difference > 0 ? ' saved' : ' extra') + ' per vehicle.';
  }
  mode.addEventListener('change', calculate);
  section.addEventListener('input', event => {
    if (event.target.matches('input')) calculate();
  });
  reset.addEventListener('click', () => {
    for (const input of section.querySelectorAll('input')) input.value = input.defaultValue;
    mode.value = 'all';
    calculate();
  });
  window.addEventListener('pageshow', calculate);
  calculate();
  find('.task-choice').hidden = false;
  reset.hidden = false;
})();

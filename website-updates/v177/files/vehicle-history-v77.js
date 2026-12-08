/* Consistent sample histories for the local website demonstrations. */
(function (root, factory) {
  'use strict';
  const history = factory();
  if (typeof module === 'object' && module.exports) module.exports = history;
  if (root) {
    root.DriveVehicleHistoryV77 = history;
    const mount = () => document.querySelectorAll('[data-vehicle-history-v77]').forEach(node => {
      node.innerHTML = history.render(node.dataset.vehicleHistoryV77);
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once: true});
    else mount();
  }
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const make = (noReportedAccidents, oneOwner, reportAvailable = true) => Object.freeze({noReportedAccidents, oneOwner, reportAvailable});
  const records = Object.freeze({
    gle450: make(true, true),
    eqe350plus: make(false, false),
    s580e: make(true, true),
    gls450: make(false, true),
    e450allterrain: make(true, false),
    sl43: make(null, false, true),
    glc300: make(true, true),
    gt55: make(false, false),
    cle53: make(true, true),
    e450sedan: make(true, true),
    gle53: make(true, true),
    e53: make(true, true),
    gls63: make(true, true),
    q755tfsi: make(true, true),
    taycan4: make(false, false),
    m5: make(true, true),
    v60crosscountry: make(true, false),
    rx350h: make(true, true),
    '911carrera': make(true, true)
  });
  const aliases = {gle: 'gle450', eqe: 'eqe350plus', cle: 'cle53', e450: 'e450sedan'};
  const unknown = make(null, false, false);
  function get(vehicle) {
    if (vehicle && typeof vehicle === 'object' && vehicle.history) return vehicle.history;
    const id = typeof vehicle === 'string' ? vehicle : vehicle && vehicle.id;
    return records[aliases[id] || id] || unknown;
  }
  function render(vehicle) {
    const history = get(vehicle);
    let status;
    if (!history.reportAvailable || history.noReportedAccidents == null) {
      status = '<span class="native-history-pill-v159 is-quiet">History unverified</span>';
    } else if (history.noReportedAccidents === true) {
      status = '<span class="native-history-pill-v159 is-clear">No reported accidents</span>';
    } else {
      status = '<span class="native-history-pill-v159 is-review">Review history</span>';
    }
    return '<div class="native-history-v159" role="group" aria-label="Vehicle history">' + status +
      (history.oneOwner === true ? '<span class="native-history-pill-v159 is-clear">1 reported owner</span>' : '') + '</div>';
  }
  return Object.freeze({get, render, records});
});

(() => {
  'use strict';
  const demo = document.querySelector('.inventory-demo-v65');
  const data = document.getElementById('inventory-catalog-v65');
  const matcher = window.DriveInventorySearchV65;
  if (!demo || !data || !matcher) return;
  const history = window.DriveVehicleHistoryV77;
  const vehicles = JSON.parse(data.textContent).map(vehicle => ({
    ...vehicle,
    history: history ? history.get(vehicle) : {}
  }));
  const search = demo.querySelector('#inventory-query-v65');
  const list = demo.querySelector('.stock-list');
  const empty = demo.querySelector('[data-inventory-empty]');
  const count = demo.querySelector('#search-results');
  const clear = demo.querySelector('[data-inventory-clear]');
  const sort = demo.querySelector('#inventory-sort-v159');
  const examples = [...demo.querySelectorAll('[data-inventory-query]')];
  const money = new Intl.NumberFormat('en-CA', {maximumFractionDigits:0});
  const fuelNames = {hybrid:'Hybrid','mild-hybrid':'Mild hybrid','plug-in-hybrid':'Plug-in hybrid',electric:'Electric',gasoline:'Gasoline'};
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const cards = vehicles.map(vehicle => {
    const card = element('article','stock-card');
    card.setAttribute('role','listitem');
    card.dataset.vehicleId = vehicle.id;
    const photo = element('div','inventory-car-photo');
    const image = element('img');
    image.src = vehicle.image;
    image.alt = vehicle.imageAlt;
    image.width = vehicle.imageWidth;
    image.height = vehicle.imageHeight;
    image.loading = 'lazy';
    image.decoding = 'async';
    photo.append(image);
    const info = element('div','inventory-car-info');
    info.append(element('h3','',vehicle.title));
    info.append(element('p','inventory-powertrain',`${fuelNames[vehicle.fuel]} · ${vehicle.driveLabel} · ${vehicle.bodyLabel}`));
    info.append(element('p','inventory-body-facts',`${vehicle.seatLabel || `${vehicle.seats} seats`} · ${vehicle.doorLabel}`));
    const price = element('div','inventory-price-row');
    const amount = element('strong','',`$${money.format(vehicle.price)}`);
    amount.append(element('small','','CAD'));
    price.append(amount,element('span','',`${money.format(vehicle.km)} km`));
    price.append(element('small','inventory-price-disclosure-v158','+ $990 doc fee + $10 VSA fee + tax'));
    info.append(price);
    const badges = history && history.render(vehicle, {compact:true,native:true});
    if (badges) {
      const highlights = element('div','inventory-car-history');
      highlights.innerHTML = badges;
      info.append(highlights);
    }
    card.append(photo,info);
    list.append(card);
    return {vehicle,card};
  });
  function update() {
    const query = search.value;
    let found = 0;
    cards.forEach(({vehicle,card}) => {
      const match = matcher.matches(vehicle,query);
      card.hidden = !match;
      if (match) found++;
    });
    empty.hidden = found !== 0;
    count.textContent = query.trim() ? `${found} of ${vehicles.length} vehicles` : `${vehicles.length} vehicles`;
    clear.hidden = !query;
    examples.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.inventoryQuery.toLowerCase() === query.trim().toLowerCase())));
  }
  function reset() {
    search.value = '';
    update();
    search.focus({preventScroll:true});
  }
  if (sort) sort.addEventListener('change', () => {
    const ordered = [...cards];
    if (sort.value === 'price-low') ordered.sort((a,b) => a.vehicle.price-b.vehicle.price);
    if (sort.value === 'price-high') ordered.sort((a,b) => b.vehicle.price-a.vehicle.price);
    if (sort.value === 'km-low') ordered.sort((a,b) => a.vehicle.km-b.vehicle.km);
    ordered.forEach(({card}) => list.append(card));
  });
  search.addEventListener('input',update);
  demo.querySelector('form').addEventListener('submit',event => {event.preventDefault();update();});
  clear.addEventListener('click',reset);
  demo.querySelector('[data-inventory-reset]').addEventListener('click',reset);
  examples.forEach(button => button.addEventListener('click',() => {
    search.value = button.dataset.inventoryQuery;
    update();
  }));
  update();
})();

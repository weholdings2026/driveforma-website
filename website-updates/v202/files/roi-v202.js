(() => {
  "use strict";
  const root = document.getElementById("listing-time");
  if (!root) return;
  const get = key => root.querySelector("#roi-" + key);
  const fields = Array.from(root.querySelectorAll("input"));
  const number = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 2 });
  const dollars = new Intl.NumberFormat("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const format = value => number.format(Math.abs(value) < 0.005 ? 0 : value);
  const pct = value => format(value) + "%";
  const cash = value => (value <= -0.005 ? "−" : "") +
    (get("currency").value === "CAD" ? "C$" : "US$") + dollars.format(Math.abs(value));
  const valid = (...values) => values.every(Number.isFinite);
  const display = (key, text) => {
    const el = get(key);
    if (el.textContent !== text) el.textContent = text;
  };
  const single = (key, value, render = format) =>
    display(key, valid(value) ? render(value) : "—");
  function range(key, limits, render = format) {
    if (!limits || !valid(...limits)) return display(key, "—");
    const [low, high] = limits.map(render);
    display(key, low === high ? low : low + " to " + high);
  }

  for (const input of fields) {
    const error = document.createElement("small");
    error.id = input.id + "-error";
    error.className = "roi-error";
    error.hidden = true;
    input.setAttribute("aria-describedby", error.id);
    input.after(error);
  }
  function update() {
    const useCounts = get("source").value === "counts";
    get("leads").parentElement.hidden = !useCounts;
    get("sales").parentElement.hidden = !useCounts;
    get("base").parentElement.hidden = useCounts;
    const values = {};
    const errors = {};
    for (const input of fields) {
      const key = input.id.slice(4);
      if (input.parentElement.hidden) continue;
      const value = input.valueAsNumber;
      if (input.validity.badInput) errors[key] = "Enter a number.";
      else if (!input.value) continue;
      else if (input.validity.rangeUnderflow) errors[key] = "Enter at least " + input.min + ".";
      else if (input.validity.rangeOverflow) errors[key] = "Enter at most " + input.max + ".";
      else if (input.validity.stepMismatch) errors[key] = input.step === "1" ?
        "Enter a whole number." : "Use at most two decimal places.";
      else if (Math.abs(value) > 999999999) errors[key] = "Enter a magnitude below 1 billion.";
      else values[key] = value;
    }
    for (const [a, b] of [["minLow", "minHigh"], ["rateLow", "rateHigh"]]) {
      if (values[a] > values[b]) {
        errors[b] = "Use a high value at least equal to the low value.";
        delete values[b];
      }
    }
    for (const [a, b] of [["leads", "sales"], ["realLeads", "realSales"]]) {
      if (values[a] < values[b]) {
        errors[b] = "Sales cannot exceed leads.";
        delete values[b];
      }
    }
    for (const input of fields) {
      const error = errors[input.id.slice(4)] || "";
      input.nextElementSibling.textContent = error;
      input.nextElementSibling.hidden = !error;
      input.setAttribute("aria-invalid", String(Boolean(error)));
    }
    const v = values;
    // Integer cents prevent floating point noise from adding a break-even sale.
    const cents = amount => Math.round(amount * 100);
    const costCents = cents(v.fee) + cents(v.extras);
    const cost = costCents / 100;
    const roi = benefit => cost > 0 ? 100 * (benefit - cost) / cost : NaN;
    single("cost", cost, cash);
    const released = [v.minHigh, v.minLow].map(minutes => v.units * (v.before - minutes) / 60);
    single("work", v.units * v.before / 60);
    range("time", released);
    range("share", released.map(hours => hours / v.people));
    range("value", released.map(hours => hours * v.hourly), cash);

    const baseline = useCounts ? v.sales / v.leads : v.base / 100;
    const sales = [v.rateLow, v.rateHigh].map(rate => v.volume * (rate / 100 - baseline));
    const profit = sales.map(count => count * v.margin);
    single("rate", 100 * baseline, pct);
    if (valid(cost) && v.margin === 0 && cost > 0) display("break", "No positive margin");
    else single("break", v.margin > 0 ? Math.ceil(costCents / cents(v.margin)) : NaN);
    range("deals", sales);
    range("profit", profit, cash);
    range("hyp", profit.map(roi), pct);
    const delta = (cents(v.newGross) - cents(v.oldGross)) / 100;
    const observedBenefit = delta + v.cash;
    single("realRate", 100 * v.realSales / v.realLeads, pct);
    single("change", delta, cash);
    single("cashNet", v.cash - cost, cash);
    single("net", observedBenefit - cost, cash);
    single("realROI", roi(observedBenefit), pct);
  }
  root.addEventListener("input", update);
  root.addEventListener("change", update);
  get("clear").addEventListener("click", () => {
    for (const input of fields) input.value = "";
    get("source").value = "counts";
    update();
    get("fee").focus();
  });
  update();
  get("tool").hidden = false;
})();

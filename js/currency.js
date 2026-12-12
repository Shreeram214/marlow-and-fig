/* ==========================================================================
   Marlow & Fig — Currency display (USD default, EUR / GBP optional)
   Menu prices are stored in US dollars. Visitors can view them in euros or
   pounds using FIXED demo exchange rates. The choice is remembered in this
   browser (localStorage). Charges would always be made in USD.

   Usage:
   - Any element with data-usd="12.5" shows that amount in the chosen currency.
   - Any element with data-currency-switcher gets a $ / € / £ toggle.
   - window.MF_CURRENCY.format(usd) returns a formatted string.
   - Listen for the "mf:currency" event on document to re-render.
   ========================================================================== */
(function () {
  "use strict";

  const RATES = {
    USD: { rate: 1, symbol: "$", label: "US dollar", locale: "en-US" },
    EUR: { rate: 0.92, symbol: "€", label: "Euro", locale: "en-IE" },
    GBP: { rate: 0.79, symbol: "£", label: "British pound", locale: "en-GB" }
  };
  const KEY = "mf-currency";

  let code = "USD";
  try { const saved = localStorage.getItem(KEY); if (RATES[saved]) code = saved; } catch (e) { /* storage unavailable */ }

  const formatters = {};
  function fmt(c, whole) {
    const k = c + (whole ? "w" : "");
    if (!formatters[k]) {
      formatters[k] = new Intl.NumberFormat(RATES[c].locale, {
        style: "currency", currency: c,
        minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2
      });
    }
    return formatters[k];
  }

  /** Convert a USD amount to the chosen currency and format it.
   *  Whole-dollar USD prices show without cents ($18); converted prices show cents (€16.56). */
  function format(usd, opts) {
    const c = (opts && opts.code) || code;
    const value = usd * RATES[c].rate;
    const whole = c === "USD" && Number.isInteger(usd) && !(opts && opts.cents);
    return fmt(c, whole).format(value);
  }

  function paint(root) {
    (root || document).querySelectorAll("[data-usd]").forEach((el) => {
      const usd = parseFloat(el.dataset.usd);
      if (!isNaN(usd)) el.textContent = format(usd, el.hasAttribute("data-cents") ? { cents: true } : null);
    });
    document.querySelectorAll("[data-currency-note]").forEach((el) => {
      el.hidden = code === "USD";
      const r = RATES[code];
      el.textContent = code === "USD" ? "" :
        `Showing approximate prices in ${r.label}s (demo rate: $1 = ${r.symbol}${r.rate.toFixed(2)}). You'd be charged in US dollars.`;
    });
    document.querySelectorAll("[data-currency-switcher] button").forEach((b) => {
      const on = b.dataset.code === code;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function set(c) {
    if (!RATES[c] || c === code) return;
    code = c;
    try { localStorage.setItem(KEY, c); } catch (e) { /* storage unavailable */ }
    paint();
    document.dispatchEvent(new CustomEvent("mf:currency", { detail: { code } }));
  }

  function buildSwitchers() {
    document.querySelectorAll("[data-currency-switcher]").forEach((box) => {
      if (box.dataset.built) return;
      box.dataset.built = "1";
      box.classList.add("currency-switch");
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Show prices in");
      box.innerHTML = Object.keys(RATES).map((c) =>
        `<button type="button" data-code="${c}" aria-pressed="false" title="Show prices in ${RATES[c].label}s"><span aria-hidden="true">${RATES[c].symbol}</span> ${c}</button>`
      ).join("");
      box.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-code]");
        if (b) set(b.dataset.code);
      });
    });
  }

  window.MF_CURRENCY = {
    RATES,
    get code() { return code; },
    format,
    /** Always format in USD (for checkout totals, which are charged in dollars). */
    usd: (n) => format(n, { code: "USD", cents: true }),
    set,
    paint
  };

  function init() { buildSwitchers(); paint(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

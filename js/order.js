/* ==========================================================================
   Marlow & Fig — Online ordering (DEMO)
   Menu with add-to-cart, saved cart (localStorage), pickup or curbside,
   pickup time based on opening hours (Austin time), tip, Texas sales tax,
   and a test-mode checkout. No order is sent and nothing is charged.
   ========================================================================== */
(function () {
  "use strict";

  const menuRoot = document.getElementById("orderMenu");
  if (!menuRoot || !window.MF_MENU) return;

  const TAX_RATE = 0.0825;          // Texas state + Austin local sales tax
  const PREP_MINUTES = 25;          // earliest pickup after ordering
  const MAX_QTY = 20;
  const STORE_KEY = "mf-order-cart";

  const { categories: CATEGORIES, dishes: DISHES } = window.MF_MENU;
  const byId = Object.fromEntries(DISHES.map((d) => [d.id, d]));
  const $ = (id) => document.getElementById(id);
  const money = (n) => window.MF_CURRENCY.format(n);
  const usd = (n) => window.MF_CURRENCY.usd(n);
  const cents = (n) => window.MF_CURRENCY.format(n, { cents: true });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const round2 = (n) => Math.round(n * 100) / 100;

  /* ---------- State ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach((k) => { if (!byId[k] || !(cart[k] > 0)) delete cart[k]; });
  const state = { method: "Pickup", tip: 0.18, diet: "" };
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ } };

  /* ---------- Menu ---------- */
  const dietOk = (d) => !state.diet || (state.diet === "nf" ? !d.diet.includes("n") : d.diet.includes(state.diet));

  function addLabel(id) {
    const q = cart[id] || 0;
    return q ? `<i class="fa-solid fa-check" aria-hidden="true"></i> ${q} added` : `<i class="fa-solid fa-plus" aria-hidden="true"></i> Add`;
  }

  function renderMenu() {
    const sections = CATEGORIES.map((c) => {
      const items = DISHES.filter((d) => d.cat === c.id && dietOk(d));
      if (!items.length) return "";
      return `<section class="order-section" id="o-${c.id}" aria-labelledby="oh-${c.id}">
        <h2 id="oh-${c.id}">${c.name}</h2>
        <div class="order-list">${items.map((d) => `
          <article class="order-item">
            <div>
              <h3>${esc(d.name)}</h3>
              <p>${esc(d.desc)}</p>
              <div class="order-item-meta"><span class="price" data-usd="${d.price}">${money(d.price)}</span>${window.MF_DIET_BADGES(d, { small: true })}</div>
            </div>
            <div class="order-item-media">
              <img src="${d.img}" alt="${esc(d.name)}" loading="lazy" decoding="async" width="104" height="96">
              <button type="button" class="add-cart${cart[d.id] ? " in" : ""}" data-add="${d.id}" aria-label="Add ${esc(d.name)} to order">${addLabel(d.id)}</button>
            </div>
          </article>`).join("")}</div>
      </section>`;
    }).join("");
    menuRoot.innerHTML = sections || '<div class="empty-state show"><i class="fa-solid fa-plate-wheat" aria-hidden="true"></i><h3>No dishes match</h3><p>Try another filter.</p></div>';
    $("orderCats").innerHTML = CATEGORIES.filter((c) => DISHES.some((d) => d.cat === c.id && dietOk(d)))
      .map((c) => `<a href="#o-${c.id}"><i class="fa-solid ${c.icon}" aria-hidden="true"></i> ${c.name}</a>`).join("");
  }

  function refreshAddButtons() {
    menuRoot.querySelectorAll("[data-add]").forEach((b) => {
      b.innerHTML = addLabel(b.dataset.add);
      b.classList.toggle("in", !!cart[b.dataset.add]);
    });
  }

  /* ---------- Pickup times (Austin time, within opening hours) ---------- */
  function pickupOptions() {
    const now = window.MF_LOCAL_NOW();
    const opts = [];
    for (let dayOffset = 0; dayOffset < 7 && opts.length < 1; dayOffset++) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset);
      const hours = window.MF_HOURS[day.getDay()];
      if (!hours) continue;
      const nowMin = dayOffset === 0 ? now.getHours() * 60 + now.getMinutes() : -1;
      const earliest = Math.max(hours[0] + 15, nowMin + PREP_MINUTES);
      const last = hours[1] - 30; // kitchen stops pickup orders 30 min before closing
      if (earliest > last) continue;
      const start = Math.ceil(earliest / 15) * 15;
      const dayLabel = dayOffset === 0 ? "Today" : dayOffset === 1 ? "Tomorrow" : day.toLocaleDateString("en-US", { weekday: "long" });
      if (dayOffset === 0 && nowMin >= hours[0]) opts.push({ v: "asap", label: `ASAP (about ${PREP_MINUTES} min)` });
      for (let m = start; m <= last; m += 15) opts.push({ v: `${dayOffset}-${m}`, label: `${dayLabel}, ${window.MF_TIME(m)}` });
    }
    return opts;
  }
  function renderTimes() {
    const sel = $("pickupTime");
    const prev = sel.value;
    const opts = pickupOptions();
    sel.innerHTML = opts.map((o) => `<option value="${o.v}">${o.label}</option>`).join("");
    if (opts.some((o) => o.v === prev)) sel.value = prev;
    const closedNow = !opts.length || opts[0].v !== "asap";
    $("cartSub").textContent = closedNow
      ? "We're closed right now. Schedule a pickup for later."
      : `${state.method} from South Congress Ave`;
  }

  /* ---------- Cart ---------- */
  function totals() {
    const subtotal = round2(Object.entries(cart).reduce((s, [id, q]) => s + byId[id].price * q, 0));
    const count = Object.values(cart).reduce((s, q) => s + q, 0);
    const tax = round2(subtotal * TAX_RATE);
    const tip = round2(subtotal * state.tip);
    return { count, subtotal, tax, tip, total: round2(subtotal + tax + tip) };
  }

  function renderCart() {
    const ids = Object.keys(cart);
    const t = totals();
    $("cartRows").innerHTML = ids.length ? ids.map((id) => {
      const d = byId[id];
      return `<div class="cart-row">
        <strong>${esc(d.name)}</strong>
        <span class="line-total" data-usd="${d.price * cart[id]}" data-cents>${cents(d.price * cart[id])}</span>
        <small><span data-usd="${d.price}">${money(d.price)}</span> each</small>
        <span class="stepper" role="group" aria-label="Quantity of ${esc(d.name)}">
          <button type="button" data-dec="${id}" aria-label="Remove one ${esc(d.name)}"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>
          <span aria-live="polite">${cart[id]}</span>
          <button type="button" data-inc="${id}" aria-label="Add one more ${esc(d.name)}"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
        </span>
      </div>`;
    }).join("") : '<div class="cart-empty"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>Your bag is empty.<br>Add something delicious.</div>';

    $("cartMore").hidden = !ids.length;
    const tipPct = Math.round(state.tip * 100);
    $("cartTotals").innerHTML = `
      <li><span>Subtotal <small>(${t.count} ${t.count === 1 ? "item" : "items"})</small></span><span data-usd="${t.subtotal}" data-cents>${cents(t.subtotal)}</span></li>
      <li><span>Sales tax <small>(8.25%)</small></span><span data-usd="${t.tax}" data-cents>${cents(t.tax)}</span></li>
      <li><span>Tip <small>(${tipPct}%)</small></span><span data-usd="${t.tip}" data-cents>${cents(t.tip)}</span></li>
      <li class="grand"><span>Total</span><span>${usd(t.total)}</span></li>`;
    $("mobileCartBtn").hidden = !ids.length || $("cartCard").classList.contains("open");
    $("mobileCartCount").textContent = `${t.count} ${t.count === 1 ? "item" : "items"}`;
    $("mobileCartTotal").textContent = usd(t.total);
  }

  function setQty(id, q) {
    if (q > 0) cart[id] = Math.min(q, MAX_QTY); else delete cart[id];
    save();
    renderCart();
    refreshAddButtons();
  }

  /* ---------- Events ---------- */
  menuRoot.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const id = b.dataset.add;
    setQty(id, (cart[id] || 0) + 1);
    window.showToast && window.showToast(`Added ${byId[id].name} to your order.`);
  });
  $("cartRows").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) setQty(inc.dataset.inc, (cart[inc.dataset.inc] || 0) + 1);
    if (dec) setQty(dec.dataset.dec, (cart[dec.dataset.dec] || 0) - 1);
  });
  document.querySelectorAll("[data-tip]").forEach((b) => b.addEventListener("click", () => {
    state.tip = parseFloat(b.dataset.tip);
    document.querySelectorAll("[data-tip]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderCart();
  }));
  document.querySelectorAll("[data-method]").forEach((b) => b.addEventListener("click", () => {
    state.method = b.dataset.method;
    document.querySelectorAll("[data-method]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderTimes();
  }));
  $("orderDiet").addEventListener("change", (e) => { state.diet = e.target.value; renderMenu(); });
  document.addEventListener("mf:currency", renderCart);

  // Mobile: the cart is a bottom sheet
  const cartCard = $("cartCard");
  $("mobileCartBtn").addEventListener("click", () => {
    cartCard.classList.add("open");
    $("mobileCartBtn").hidden = true;
    setTimeout(() => $("cartClose").focus(), 100);
  });
  $("cartClose").addEventListener("click", () => { cartCard.classList.remove("open"); renderCart(); });

  $("checkoutBtn").addEventListener("click", () => {
    const t = totals();
    if (!t.count) return;
    const sel = $("pickupTime");
    if (!sel.value) { window.showToast("No pickup times are available right now.", "fa-circle-exclamation"); return; }
    const when = sel.options[sel.selectedIndex].text;
    const lines = Object.entries(cart).map(([id, q]) => [`${q} × ${byId[id].name}`, byId[id].price * q]);
    window.MF_CHECKOUT.open({
      title: "Pay for your order",
      intro: `${state.method} · ${when}`,
      lines: [...lines, ["Sales tax (8.25%)", t.tax], [`Tip (${Math.round(state.tip * 100)}%)`, t.tip], ["Total (USD)", t.total, "grand"]],
      total: t.total,
      doneTitle: "Order confirmed (demo)",
      doneHTML: (info) => `<p>Thanks, ${esc(info.name.split(" ")[0])}! In real life your ${state.method.toLowerCase()} order would be ready <strong>${esc(when.replace(/^ASAP.*/, "in about " + PREP_MINUTES + " minutes"))}</strong>, and a receipt would go to ${esc(info.email)}.</p>`,
      onSuccess: () => { cart = {}; save(); renderCart(); refreshAddButtons(); cartCard.classList.remove("open"); }
    });
  });

  // Init
  renderMenu();
  renderTimes();
  renderCart();
  setInterval(renderTimes, 60000);
})();

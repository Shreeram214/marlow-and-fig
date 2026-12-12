/* ==========================================================================
   Marlow & Fig — Interactive Menu
   Category tabs, search, dietary filters (Vegan, Vegetarian, Gluten-free,
   Dairy-free, Nut-free), popular toggle and currency display.
   All dishes & prices are fictional (stored in USD).
   ========================================================================== */
(function () {
  "use strict";

  const root = document.getElementById("menuRoot");
  if (!root) return;

  const { categories: CATEGORIES, dishes: DISHES } = window.MF_MENU;
  const money = (n) => window.MF_CURRENCY ? window.MF_CURRENCY.format(n) : "$" + n;

  // Dietary filters. "nf" (nut-free) hides dishes that contain nuts.
  const DIET_FILTERS = [
    { id: "vg", label: "Vegan", icon: "fa-seedling", test: (d) => d.diet.includes("vg") },
    { id: "v", label: "Vegetarian", icon: "fa-leaf", test: (d) => d.diet.includes("v") },
    { id: "gf", label: "Gluten-free", icon: "fa-wheat-awn", test: (d) => d.diet.includes("gf") },
    { id: "df", label: "Dairy-free", icon: "fa-cow", test: (d) => d.diet.includes("df") },
    { id: "nf", label: "Nut-free", icon: "fa-ban", test: (d) => !d.diet.includes("n") }
  ];

  const state = { cat: "all", diets: new Set(), popular: false, q: "" };

  const tabs = document.getElementById("catTabs");
  const searchInput = document.getElementById("menuSearch");
  const searchClear = document.getElementById("searchClear");
  const popularBtn = document.getElementById("popularToggle");
  const dietBox = document.getElementById("dietFilters");
  const resultCount = document.getElementById("resultCount");
  const empty = document.getElementById("menuEmpty");
  const resetBtns = Array.from(document.querySelectorAll("[data-menu-reset]"));
  const toolbar = document.querySelector(".menu-toolbar");

  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  dietBox.innerHTML = DIET_FILTERS.map((f) =>
    `<button type="button" class="diet-chip" data-diet="${f.id}" aria-pressed="false"><i class="fa-solid ${f.icon}" aria-hidden="true"></i> ${f.label}</button>`
  ).join("");

  function cardHTML(d, i) {
    const badge = d.tag === "best"
      ? '<span class="dish-badge best"><i class="fa-solid fa-star" aria-hidden="true"></i> Guest Favorite</span>'
      : d.tag === "chef"
        ? '<span class="dish-badge chef"><i class="fa-solid fa-award" aria-hidden="true"></i> Chef\'s Pick</span>'
        : "";
    return `
      <article class="dish-card" data-id="${d.id}" style="animation-delay:${Math.min(i, 8) * 0.05}s">
        <div class="dish-media">
          <img src="${d.img}" alt="${escapeHtml(d.name)}" loading="lazy" decoding="async" width="640" height="480">
          ${badge}
        </div>
        <div class="dish-body">
          <div class="dish-top">
            <h3>${escapeHtml(d.name)}</h3>
          </div>
          <p>${escapeHtml(d.desc)}</p>
          <div class="dish-foot">
            <span class="price" data-usd="${d.price}">${money(d.price)}</span>
            ${window.MF_DIET_BADGES(d)}
          </div>
        </div>
      </article>`;
  }

  function matches(d) {
    for (const id of state.diets) {
      const f = DIET_FILTERS.find((x) => x.id === id);
      if (f && !f.test(d)) return false;
    }
    if (state.popular && !d.tag) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      if (!d.name.toLowerCase().includes(q) && !d.desc.toLowerCase().includes(q)) return false;
    }
    return true;
  }

  function buildTabs() {
    const filtered = DISHES.filter(matches);
    const counts = CATEGORIES.reduce((acc, c) => { acc[c.id] = filtered.filter((d) => d.cat === c.id).length; return acc; }, {});
    const all = [{ id: "all", name: "All Dishes", icon: "fa-utensils" }, ...CATEGORIES];
    tabs.innerHTML = all.map((c) => {
      const n = c.id === "all" ? filtered.length : counts[c.id];
      return `<button type="button" class="cat-tab${state.cat === c.id ? " active" : ""}" role="tab" aria-selected="${state.cat === c.id}" data-cat="${c.id}">
        <i class="fa-solid ${c.icon}" aria-hidden="true"></i> ${c.name} <span class="count">${n}</span></button>`;
    }).join("");
  }

  function render() {
    const cats = state.cat === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === state.cat);
    let total = 0;
    let html = "";
    cats.forEach((c) => {
      const items = DISHES.filter((d) => d.cat === c.id && matches(d));
      if (!items.length) return;
      total += items.length;
      html += `
        <section class="menu-category" id="cat-${c.id}" aria-labelledby="h-${c.id}">
          <div class="menu-category-head">
            <div class="menu-category-title">
              <span class="cat-icon"><i class="fa-solid ${c.icon}" aria-hidden="true"></i></span>
              <div>
                <h2 id="h-${c.id}">${c.name}</h2>
                <p>${c.blurb}</p>
              </div>
            </div>
            <span class="dish-cuisine">${items.length} ${items.length === 1 ? "dish" : "dishes"}</span>
          </div>
          <div class="menu-grid">${items.map(cardHTML).join("")}</div>
        </section>`;
    });
    root.innerHTML = html;
    empty.classList.toggle("show", total === 0);
    const catName = state.cat === "all" ? "all categories" : CATEGORIES.find((c) => c.id === state.cat).name;
    const extras = [
      ...DIET_FILTERS.filter((f) => state.diets.has(f.id)).map((f) => f.label.toLowerCase()),
      state.popular ? "favorites" : ""
    ].filter(Boolean).join(", ");
    resultCount.innerHTML = `Showing <strong>${total}</strong> ${total === 1 ? "dish" : "dishes"} in <strong>${catName}</strong>${extras ? ` · ${extras}` : ""}${state.q ? ` · matching “<strong>${escapeHtml(state.q)}</strong>”` : ""}`;
    buildTabs();
  }

  function scrollToMenuTop() {
    const anchor = document.getElementById("menuTop");
    if (!anchor) return;
    const headerH = document.getElementById("siteHeader").offsetHeight;
    const y = anchor.getBoundingClientRect().top + window.scrollY - headerH - toolbar.offsetHeight + 10;
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
  }

  function setCat(cat, scroll = true) {
    state.cat = cat;
    render();
    const url = new URL(window.location);
    if (cat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", cat);
    history.replaceState(null, "", url);
    const active = tabs.querySelector(".cat-tab.active");
    active && active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    if (scroll) scrollToMenuTop();
  }

  function syncDietButtons() {
    dietBox.querySelectorAll("[data-diet]").forEach((b) => {
      const on = state.diets.has(b.dataset.diet);
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  // Events
  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (btn) setCat(btn.dataset.cat);
  });

  let debounce;
  searchInput.addEventListener("input", () => {
    clearTimeout(debounce);
    searchClear.classList.toggle("show", searchInput.value.length > 0);
    debounce = setTimeout(() => { state.q = searchInput.value.trim(); render(); }, 160);
  });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { searchInput.value = ""; searchClear.classList.remove("show"); state.q = ""; render(); }
  });
  searchClear.addEventListener("click", () => {
    searchInput.value = ""; searchClear.classList.remove("show"); state.q = ""; render(); searchInput.focus();
  });

  dietBox.addEventListener("click", (e) => {
    const b = e.target.closest("[data-diet]");
    if (!b) return;
    const id = b.dataset.diet;
    if (state.diets.has(id)) state.diets.delete(id); else state.diets.add(id);
    syncDietButtons();
    render();
  });

  popularBtn.addEventListener("click", () => {
    state.popular = !state.popular;
    popularBtn.setAttribute("aria-pressed", String(state.popular));
    render();
  });

  resetBtns.forEach((b) => b.addEventListener("click", () => {
    state.cat = "all"; state.diets.clear(); state.popular = false; state.q = "";
    searchInput.value = ""; searchClear.classList.remove("show");
    popularBtn.setAttribute("aria-pressed", "false");
    syncDietButtons();
    setCat("all");
  }));

  // Initial state from URL (?cat=pizza-pasta, ?popular=1, ?diet=vg,gf)
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("cat");
  if (params.get("popular") === "1") { state.popular = true; popularBtn.setAttribute("aria-pressed", "true"); }
  (params.get("diet") || "").split(",").forEach((id) => { if (DIET_FILTERS.some((f) => f.id === id)) state.diets.add(id); });
  syncDietButtons();
  if (initialCat && CATEGORIES.some((c) => c.id === initialCat)) state.cat = initialCat;
  render();
  if (initialCat || params.get("popular") || params.get("diet")) setTimeout(scrollToMenuTop, 350);

  /* ---------- QR promo: scannable code that opens the table menu ---------- */
  const promo = document.getElementById("qrPromoCode");
  if (promo && typeof window.qrcode === "function") {
    const local = location.protocol === "file:" || ["localhost", "127.0.0.1", ""].includes(location.hostname);
    const target = (local ? window.MF_SITE_URL : location.origin) + "/qr-menu?table=7";
    const qr = window.qrcode(0, "M");
    qr.addData(target);
    qr.make();
    promo.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }
})();

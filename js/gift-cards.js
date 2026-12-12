/* ==========================================================================
   Marlow & Fig — Gift cards (DEMO)
   Amount and design picker, live preview, validation and a test-mode
   checkout. Nothing is charged and no gift card or email is created.
   ========================================================================== */
(function () {
  "use strict";

  const form = document.getElementById("gcForm");
  if (!form) return;

  const $ = (id) => document.getElementById(id);
  const usd = (n) => window.MF_CURRENCY.usd(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const state = { amount: 100, custom: false, design: "fig" };

  // Delivery date: today (Austin) up to one year ahead
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = window.MF_LOCAL_NOW();
  const maxD = new Date(today); maxD.setFullYear(maxD.getFullYear() + 1);
  $("gcDate").min = iso(today);
  $("gcDate").max = iso(maxD);
  $("gcDate").value = iso(today);

  function amount() {
    if (!state.custom) return state.amount;
    const v = parseFloat($("gcCustom").value);
    return isNaN(v) ? 0 : Math.round(v);
  }

  function preview() {
    const a = amount();
    $("gcPrevAmount").textContent = a ? usd(a).replace(/\.00$/, "") : "$—";
    $("gcBtnAmount").textContent = a ? usd(a) : "$—";
    const to = $("gcTo").value.trim();
    $("gcPrevTo").textContent = to ? `For ${to}` : "For someone special";
    $("gcPrevMsg").textContent = $("gcMsg").value.trim() || "Dinner's on me. Enjoy!";
    $("gcPreview").dataset.design = state.design;
    $("gcMsgCount").textContent = `${$("gcMsg").value.length}/140`;
  }

  $("amountGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-amount]");
    if (!b) return;
    state.custom = b.dataset.amount === "custom";
    if (!state.custom) state.amount = +b.dataset.amount;
    $("amountGrid").querySelectorAll("[data-amount]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("customField").hidden = !state.custom;
    if (state.custom) $("gcCustom").focus();
    preview();
  });
  $("designRow").addEventListener("click", (e) => {
    const b = e.target.closest("[data-design]");
    if (!b) return;
    state.design = b.dataset.design;
    $("designRow").querySelectorAll("[data-design]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    preview();
  });
  ["gcTo", "gcMsg", "gcCustom"].forEach((id) => $(id).addEventListener("input", preview));

  /* ---------- Validation ---------- */
  const rules = {
    gcCustom: () => !state.custom || (amount() >= 10 && amount() <= 1000) || "Enter an amount between $10 and $1,000.",
    gcTo: () => $("gcTo").value.trim().length >= 2 || "Please enter the recipient's name.",
    gcToEmail: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("gcToEmail").value.trim()) || "Please enter a valid email address.",
    gcFrom: () => $("gcFrom").value.trim().length >= 2 || "Please enter your name."
  };
  function check(id) {
    const r = rules[id]();
    const ok = r === true;
    const field = $(id).closest(".field");
    field.classList.toggle("invalid", !ok);
    field.classList.toggle("valid", ok && $(id).value.trim() !== "");
    $(id).setAttribute("aria-invalid", String(!ok));
    $(id + "-err").textContent = ok ? "" : r;
    return ok;
  }
  Object.keys(rules).forEach((id) => $(id).addEventListener("blur", () => { if ($(id).value) check(id); }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((id) => !check(id));
    if (bad.length) { $(bad[0]).focus(); window.showToast("Please fix the highlighted fields.", "fa-circle-exclamation"); return; }
    const a = amount();
    const to = $("gcTo").value.trim();
    const toEmail = $("gcToEmail").value.trim();
    const dateVal = $("gcDate").value;
    const sendToday = !dateVal || dateVal === iso(today);
    const when = sendToday ? "today" : new Date(dateVal + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    window.MF_CHECKOUT.open({
      title: "Buy a gift card",
      intro: `Your details, for the receipt. Emailed to ${to} ${sendToday ? "right away" : "on " + when}.`,
      askPhone: false,
      lines: [[`Gift card for ${to}`, a], ["Fees", "None"], ["Total (USD)", a, "grand"]],
      total: a,
      doneTitle: "Gift card ready (demo)",
      doneHTML: () => `<p>In real life, a <strong>${esc(usd(a))}</strong> gift card would be emailed to <strong>${esc(toEmail)}</strong> ${sendToday ? "within a few minutes" : "on " + esc(when)}.</p>`,
      onSuccess: () => {
        form.reset();
        $("gcDate").value = iso(today);
        form.querySelectorAll(".field").forEach((f) => f.classList.remove("valid", "invalid"));
        preview();
      }
    });
  });

  document.addEventListener("mf:currency", preview);
  preview();
})();

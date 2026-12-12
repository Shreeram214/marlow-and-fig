/* ==========================================================================
   Marlow & Fig — Demo checkout (TEST MODE, used by order.html and gift-cards.html)
   Looks like a hosted card checkout, but nothing is charged or sent:
   - The card fields are read-only and pre-filled with a public test card
     number (4242 4242 4242 4242), so no real card details can be typed in.
   - Contact details are validated in the browser and then discarded.
   ========================================================================== */
(function () {
  "use strict";

  const usd = (n) => window.MF_CURRENCY.usd(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.id = "checkoutModal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "coTitle");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
  <div class="modal-box checkout-box">
    <button type="button" class="modal-close" data-co-close aria-label="Close checkout"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>

    <div class="checkout-step" data-step="pay">
      <span class="test-mode"><i class="fa-solid fa-flask" aria-hidden="true"></i> Test mode · demo</span>
      <h2 id="coTitle">Checkout</h2>
      <p style="color:var(--muted);margin-bottom:10px" id="coIntro"></p>
      <ul class="checkout-summary" id="coSummary"></ul>
      <form id="coForm" novalidate>
        <div class="form-grid" style="gap:12px 14px;margin-top:14px">
          <div class="field">
            <label for="coName">Name <span class="req">*</span></label>
            <div class="input-wrap"><i class="fa-regular fa-user" aria-hidden="true"></i><input type="text" id="coName" autocomplete="name" placeholder="Alex Morgan" aria-describedby="coName-err"></div>
            <span class="error-msg" id="coName-err" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="coEmail">Email <span class="req">*</span></label>
            <div class="input-wrap"><i class="fa-regular fa-envelope" aria-hidden="true"></i><input type="email" id="coEmail" autocomplete="email" placeholder="you@example.com" aria-describedby="coEmail-err"></div>
            <span class="error-msg" id="coEmail-err" aria-live="polite"></span>
          </div>
          <div class="field full" id="coPhoneField">
            <label for="coPhone">Mobile, for a text when it's ready <span class="req">*</span></label>
            <div class="input-wrap"><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i><input type="tel" id="coPhone" autocomplete="tel" inputmode="tel" placeholder="(512) 555-0100" aria-describedby="coPhone-err"></div>
            <span class="error-msg" id="coPhone-err" aria-live="polite"></span>
          </div>
        </div>
        <div class="pay-card">
          <div class="pay-head"><span>Card details (test card)</span><span aria-hidden="true"><i class="fa-brands fa-cc-visa"></i><i class="fa-brands fa-cc-mastercard"></i><i class="fa-brands fa-cc-amex"></i><i class="fa-brands fa-apple-pay"></i></span></div>
          <div class="pay-grid">
            <div class="full"><label for="coCard">Card number</label><input id="coCard" value="4242 4242 4242 4242" readonly aria-describedby="coCardNote"></div>
            <div><label for="coExp">Expiry</label><input id="coExp" value="12 / 34" readonly></div>
            <div><label for="coCvc">CVC</label><input id="coCvc" value="123" readonly></div>
          </div>
          <p class="cart-fine" id="coCardNote" style="margin-top:10px"><i class="fa-solid fa-lock" aria-hidden="true"></i> Demo only: these are public test values and can't be changed. Never enter a real card on a demo site.</p>
        </div>
        <button type="submit" class="btn pay-btn" id="coPay"><i class="fa-solid fa-lock" aria-hidden="true"></i> <span>Pay</span></button>
      </form>
    </div>

    <div class="checkout-step" data-step="done" hidden style="text-align:center">
      <div class="success-check"><i class="fa-solid fa-check" aria-hidden="true"></i></div>
      <h2 id="coDoneTitle">Test payment approved</h2>
      <p style="color:var(--muted)">Demo reference <strong id="coRef">MF-00000</strong></p>
      <div id="coDoneBody"></div>
      <div class="demo-banner" role="note" style="text-align:left">
        <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
        <div><strong>Nothing was charged or sent.</strong> This is a portfolio demo running in test mode. No order was placed and no email will arrive.</div>
      </div>
      <div class="modal-actions"><button type="button" class="btn" data-co-close>Done</button></div>
    </div>
  </div>`;
  document.body.appendChild(modal);

  const $ = (id) => document.getElementById(id);
  let current = null;
  let lastFocus = null;

  const rules = {
    coName: (v) => v.trim().length >= 2 || "Please enter your name.",
    coEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
    coPhone: (v) => window.MF_VALID_PHONE(v) || "Enter a valid phone number, e.g. (512) 555-0100."
  };
  function check(id) {
    const input = $(id);
    if (input.closest(".field").hidden) return true;
    const r = rules[id](input.value);
    const ok = r === true;
    const field = input.closest(".field");
    field.classList.toggle("invalid", !ok);
    field.classList.toggle("valid", ok);
    input.setAttribute("aria-invalid", String(!ok));
    $(id + "-err").textContent = ok ? "" : r;
    return ok;
  }
  Object.keys(rules).forEach((id) => $(id).addEventListener("blur", () => { if ($(id).value) check(id); }));

  function step(name) {
    modal.querySelectorAll(".checkout-step").forEach((s) => { s.hidden = s.dataset.step !== name; });
  }

  function open(opts) {
    current = opts;
    lastFocus = document.activeElement;
    $("coTitle").textContent = opts.title || "Checkout";
    $("coIntro").textContent = opts.intro || "";
    $("coPhoneField").hidden = opts.askPhone === false;
    $("coSummary").innerHTML = opts.lines.map(([k, v, cls]) =>
      `<li class="${cls || ""}"><span>${esc(k)}</span><span>${typeof v === "number" ? usd(v) : esc(v)}</span></li>`).join("");
    $("coPay").querySelector("span").textContent = `Pay ${usd(opts.total)}`;
    $("coPay").classList.remove("loading");
    step("pay");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $("coName").focus(), 120);
  }
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-co-close]")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });

  $("coForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((id) => !check(id));
    if (bad.length) { $(bad[0]).focus(); return; }
    const btn = $("coPay");
    btn.classList.add("loading");
    btn.querySelector("span").textContent = "Processing test payment…";
    setTimeout(() => {
      const ref = "MF-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      $("coRef").textContent = ref;
      $("coDoneTitle").textContent = current.doneTitle || "Test payment approved";
      $("coDoneBody").innerHTML = current.doneHTML ? current.doneHTML({ name: $("coName").value.trim(), email: $("coEmail").value.trim(), ref }) : "";
      step("done");
      modal.querySelector(".checkout-step[data-step='done'] [data-co-close]").focus();
      $("coForm").reset();
      modal.querySelectorAll(".field").forEach((f) => f.classList.remove("valid", "invalid"));
      current.onSuccess && current.onSuccess(ref);
    }, 1200);
  });

  window.MF_CHECKOUT = { open, close };
})();

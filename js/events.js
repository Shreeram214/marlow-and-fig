/* ==========================================================================
   Marlow & Fig — Events page helpers
   Sets the earliest enquiry date (today, Austin time) and pre-selects a
   package when its "Choose" button is clicked. The form itself is handled by
   the shared demo-form code in main.js (nothing is sent).
   ========================================================================== */
(function () {
  "use strict";
  const date = document.getElementById("eDate");
  const pkg = document.getElementById("ePackage");
  if (!date || !pkg) return;

  const pad = (n) => String(n).padStart(2, "0");
  const now = window.MF_LOCAL_NOW();
  date.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  document.querySelectorAll("[data-package]").forEach((a) => a.addEventListener("click", () => {
    pkg.value = a.dataset.package;
    setTimeout(() => document.getElementById("eName").focus({ preventScroll: true }), 600);
  }));
})();

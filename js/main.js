/* ==========================================================================
   Marlow & Fig — Shared site behaviour (all pages)
   Navigation, dropdowns, scroll effects, reveal animations, FAQ, back-to-top,
   open/closed status, demo form handling, toast helper.
   ========================================================================== */

/* ---------- Site-wide settings (shared with other scripts) ---------- */
// Public URL used inside QR codes when the site runs locally. Change it after deploying.
window.MF_SITE_URL = "https://marlow-and-fig-demo.pages.dev";
window.MF_TIMEZONE = "America/Chicago"; // Austin, Texas
// Opening hours in minutes after midnight, by weekday (0 = Sunday). null = closed.
window.MF_HOURS = [
  [10 * 60, 21 * 60],       // Sunday    10:00 AM – 9:00 PM (brunch until 3 PM)
  null,                     // Monday    closed
  [11 * 60 + 30, 22 * 60],  // Tuesday   11:30 AM – 10:00 PM
  [11 * 60 + 30, 22 * 60],  // Wednesday
  [11 * 60 + 30, 22 * 60],  // Thursday
  [11 * 60 + 30, 23 * 60],  // Friday    11:30 AM – 11:00 PM
  [11 * 60 + 30, 23 * 60]   // Saturday
];
/** Current date/time in Austin, as a Date whose local fields hold Austin wall-clock time. */
window.MF_LOCAL_NOW = function () {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: window.MF_TIMEZONE, year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23"
    }).formatToParts(new Date()).reduce((a, p) => { a[p.type] = p.value; return a; }, {});
    return new Date(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute, +parts.second);
  } catch (e) {
    return new Date();
  }
};
/** Minutes after midnight to "11:30 AM" (12-hour clock). */
window.MF_TIME = function (mins) {
  const h = Math.floor(mins / 60) % 24, m = mins % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};
/** Phone check: US/Canada 10-digit numbers, or international numbers with +country code. */
window.MF_VALID_PHONE = function (v) {
  const digits = String(v).replace(/[\s().-]/g, "");
  if (/^\+?1?[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return true;
  return /^\+[2-9]\d{6,14}$/.test(digits);
};

(function () {
  "use strict";

  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  document.documentElement.classList.add("js");

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Image fallback for remote photos ---------- */
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && !t.classList.contains("img-fallback")) {
      t.classList.add("img-fallback");
    }
  }, true);

  /* ---------- Toast helper (exposed for other scripts) ---------- */
  let toastTimer;
  window.showToast = function (message, icon = "fa-circle-check") {
    let toast = $(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span></span>`;
    toast.querySelector("span").textContent = message;
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
  };

  /* ---------- Active navigation highlighting ---------- */
  const page = document.body.dataset.page;
  $$(".nav-list > li > a[data-page]").forEach((a) => {
    if (a.dataset.page === page) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Mobile navigation ---------- */
  const header = $("#siteHeader");
  const nav = $("#mainNav");
  const burger = $("#hamburger");
  const backdrop = $(".nav-backdrop");

  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    backdrop && backdrop.classList.toggle("show", open);
    document.body.classList.toggle("nav-open", open);
    if (open) {
      const first = nav.querySelector("a");
      first && setTimeout(() => first.focus(), 300);
    }
  }
  burger && burger.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  backdrop && backdrop.addEventListener("click", () => setNav(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) {
      setNav(false);
      burger.focus();
    }
  });
  // Close mobile nav when a link is chosen
  nav && nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.classList.contains("open")) setNav(false);
  });
  // Reset when resizing to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100 && nav && nav.classList.contains("open")) setNav(false);
  });

  /* ---------- Dropdown toggles (click / touch / keyboard) ---------- */
  $$(".dd-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const li = btn.closest(".has-dropdown");
      const isOpen = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      $$(".has-dropdown.open").forEach((other) => {
        if (other !== li) {
          other.classList.remove("open");
          other.querySelector(".dd-toggle").setAttribute("aria-expanded", "false");
        }
      });
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-dropdown")) {
      $$(".has-dropdown.open").forEach((li) => {
        li.classList.remove("open");
        li.querySelector(".dd-toggle").setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------- Header shadow + back to top ---------- */
  const toTop = $(".back-to-top");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    header && header.classList.toggle("scrolled", y > 10);
    toTop && toTop.classList.toggle("show", y > 600);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  toTop && toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  /* ---------- Smooth scrolling for same-page anchors ---------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (id.length < 2) return;
    const target = document.getElementById(id.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", id);
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }
  // Auto-stagger children of grids marked data-stagger
  $$("[data-stagger]").forEach((grid) => {
    Array.from(grid.children).forEach((child, i) => child.style.setProperty("--delay", `${(i % 6) * 0.08}s`));
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-q").forEach((q) => {
    const answer = document.getElementById(q.getAttribute("aria-controls"));
    if (!answer) return;
    q.addEventListener("click", () => {
      const expanded = q.getAttribute("aria-expanded") === "true";
      // Close others in the same FAQ group
      $$(".faq-q[aria-expanded='true']", q.closest(".faq")).forEach((other) => {
        if (other !== q) {
          other.setAttribute("aria-expanded", "false");
          const a = document.getElementById(other.getAttribute("aria-controls"));
          a.style.height = a.scrollHeight + "px";
          requestAnimationFrame(() => { a.style.height = "0px"; });
        }
      });
      q.setAttribute("aria-expanded", String(!expanded));
      if (expanded) {
        answer.style.height = answer.scrollHeight + "px";
        requestAnimationFrame(() => { answer.style.height = "0px"; });
      } else {
        answer.style.height = answer.scrollHeight + "px";
        answer.addEventListener("transitionend", function done() {
          if (q.getAttribute("aria-expanded") === "true") answer.style.height = "auto";
          answer.removeEventListener("transitionend", done);
        });
      }
    });
  });

  /* ---------- Open / closed status (Austin time, see MF_HOURS) ---------- */
  $$("[data-open-status]").forEach((el) => {
    const now = window.MF_LOCAL_NOW();
    const mins = now.getHours() * 60 + now.getMinutes();
    const today = window.MF_HOURS[now.getDay()];
    const open = !!today && mins >= today[0] && mins < today[1];
    el.classList.toggle("closed", !open);
    if (open) {
      el.textContent = `Open now · until ${window.MF_TIME(today[1])}`;
    } else {
      let label = "";
      for (let i = 0; i < 8; i++) {
        const day = (now.getDay() + i) % 7;
        const h = window.MF_HOURS[day];
        if (!h || (i === 0 && mins >= h[0])) continue;
        const when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_NAMES[day];
        label = `opens ${when} ${window.MF_TIME(h[0])}`;
        break;
      }
      el.textContent = `Closed now · ${label}`;
    }
  });

  /* ---------- Current year ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Simple demo forms (events enquiry, newsletter): validate, then show a message ---------- */
  $$("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      $$("[required]", form).forEach((input) => {
        const field = input.closest(".field");
        let ok = input.type === "checkbox" ? input.checked : input.value.trim() !== "";
        if (ok && input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        if (ok && input.type === "tel") ok = window.MF_VALID_PHONE(input.value);
        if (ok && input.type === "date" && input.min) ok = input.value >= input.min;
        if (ok && input.type === "number") ok = +input.value >= +(input.min || 0) && (!input.max || +input.value <= +input.max);
        if (field) { field.classList.toggle("invalid", !ok); field.classList.toggle("valid", ok); }
        input.setAttribute("aria-invalid", String(!ok));
        const err = field && field.querySelector(".error-msg");
        if (err) err.textContent = ok ? "" : (input.dataset.error || "Please check this field.");
        if (!ok && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); window.showToast("Please fix the highlighted fields.", "fa-circle-exclamation"); return; }
      form.reset();
      $$(".field", form).forEach((f) => f.classList.remove("valid", "invalid"));
      window.showToast(form.dataset.demoForm || "Demo only: nothing was sent.", "fa-circle-info");
    });
  });

  /* ---------- Contact form (demo only — nothing is sent) ---------- */
  const contactForm = $("#contactForm");
  if (contactForm) {
    const rules = {
      cName: (v) => v.trim().length >= 2 || "Please enter your name (at least 2 characters).",
      cEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
      cPhone: (v) => v.trim() === "" || window.MF_VALID_PHONE(v) || "Enter a valid phone number, e.g. (512) 555-0142 or +44 20 7946 0958.",
      cSubject: (v) => v !== "" || "Please choose a subject.",
      cMessage: (v) => v.trim().length >= 10 || "Message should be at least 10 characters."
    };
    const validateField = (input) => {
      const rule = rules[input.id];
      if (!rule) return true;
      const result = rule(input.value);
      const field = input.closest(".field");
      const err = field.querySelector(".error-msg");
      const ok = result === true;
      field.classList.toggle("invalid", !ok);
      field.classList.toggle("valid", ok && input.value.trim() !== "");
      input.setAttribute("aria-invalid", String(!ok));
      err.textContent = ok ? "" : result;
      return ok;
    };
    Object.keys(rules).forEach((id) => {
      const input = document.getElementById(id);
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid")) validateField(input);
      });
    });
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      Object.keys(rules).forEach((id) => {
        const input = document.getElementById(id);
        if (!validateField(input) && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      contactForm.reset();
      $$(".field", contactForm).forEach((f) => f.classList.remove("valid", "invalid"));
      window.showToast("Demo only: your message looks good, but nothing was sent. Please call or email for real enquiries.", "fa-circle-info");
    });
  }
})();

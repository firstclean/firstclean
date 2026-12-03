/**
 * First Clean (فرست كلين) — Conversion & Interactive UI Script
 * Lightweight, zero-dependency Vanilla JS optimized for Core Web Vitals
 */

(function () {
  "use strict";

  const WA_NUMBER = "201112108011";

  // 1. Smart Pre-filled WhatsApp Intent Builder (Zero-Friction)
  const areaButtons = document.querySelectorAll("[data-intent-area]");
  const unitButtons = document.querySelectorAll("[data-intent-unit]");
  const smartWaBtn = document.getElementById("smart-wa-cta");

  let selectedArea = "التجمع الخامس";
  let selectedUnit = "تنظيف فيلا";

  function updateSmartWhatsAppLink() {
    if (!smartWaBtn) return;
    const message =
      "أهلاً فرست كلين، محتاج حجز خدمة (" +
      selectedUnit +
      ") في منطقة (" +
      selectedArea +
      ")، ممكن أعرف أسرع ميعاد متاح النهاردة والتفاصيل؟";
    smartWaBtn.href =
      "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  areaButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      areaButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      selectedArea = btn.getAttribute("data-intent-area") || selectedArea;
      updateSmartWhatsAppLink();
    });
  });

  unitButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      unitButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      selectedUnit = btn.getAttribute("data-intent-unit") || selectedUnit;
      updateSmartWhatsAppLink();
    });
  });

  updateSmartWhatsAppLink();

  // 2. Interactive Before / After Comparison Slider (RTL-aware)
  const baRange = document.getElementById("ba-range");
  const baBefore = document.getElementById("ba-before");
  const baDivider = document.getElementById("ba-divider");
  const baHandle = document.getElementById("ba-handle");

  function updateBeforeAfter(value) {
    if (!baBefore || !baDivider || !baHandle) return;
    var pct = Math.max(5, Math.min(95, Number(value)));
    // In RTL, clip from the right edge so dragging left reveals spotless result
    baBefore.style.clipPath = "inset(0 " + pct + "% 0 0)";
    baDivider.style.right = pct + "%";
    baHandle.style.right = pct + "%";
  }

  if (baRange) {
    baRange.addEventListener("input", function (e) {
      updateBeforeAfter(e.target.value);
    });
    updateBeforeAfter(baRange.value);
  }

  // 3. Accessible FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");

      // Close sibling items for clean reading
      document.querySelectorAll(".faq-item.is-open").forEach(function (openItem) {
        openItem.classList.remove("is-open");
        const openBtn = openItem.querySelector(".faq-trigger");
        if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Lightweight Scroll Reveal (respects reduced motion)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();

/* Fade sections and cards in as they scroll into view. */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var sel = ".section-head, .feature, .info-card, .form-card, .steps > *, .split > div, .card, .cta-band, .footer__grid > *";
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  function scan() {
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      io.observe(el);
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    scan();
    // product cards are drawn by main.js, also after filtering or language change
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  });
})();

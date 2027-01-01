(function () {
  var SN = window.SN || { business: {}, products: [], why: [], otherCategories: [] };
  var I = window.SNI18N;
  var t = I.t;
  var B = SN.business;

  var ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5 0-.1-.6-1.5-.9-2.1-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.3z"/><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.3a2 2 0 0 0-.6-1.4L18 9h-4v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14"/><path d="M15 6v14"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function digits(v) { return v == null ? "" : String(v).replace(/[^\d+]/g, ""); }

  function addressText() {
    var a = B.address || {};
    var parts = [a.line1, a.line2, a.area, a.city, a.state];
    if (a.pin) parts.push(a.pin);
    return parts.filter(Boolean).join(", ");
  }

  function valueOrDefault(v, useTbc) {
    if (v == null || v === "" || (Array.isArray(v) && !v.length)) {
      return useTbc ? '<span class="tbc">' + esc(t("common.tbc")) + "</span>" : "";
    }
    return esc(v);
  }

  /* ----- data binding ----- */
  function bindStatic() {
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind");
      var v;
      switch (key) {
        case "brand": v = B.name; break;
        case "phone": v = (B.phones && B.phones[0]) || null; break;
        case "whatsapp": v = B.whatsapp; break;
        case "email": v = B.email; break;
        case "address": v = addressText(); break;
        case "hours": v = B.hours; break;
        case "established": v = B.established; break;
        case "type": v = B.businessType; break;
        case "sells": v = B.sells; break;
        case "area": v = B.serviceArea; break;
        case "gst": v = B.gst; break;
        case "recipient": v = B.enquiryRecipient; break;
        default: v = null;
      }
      el.innerHTML = valueOrDefault(v, true);
    });

    document.querySelectorAll("[data-link]").forEach(function (el) {
      var key = el.getAttribute("data-link");
      if (key === "tel") {
        var ph = B.phones && B.phones[0];
        if (ph) { el.setAttribute("href", "tel:" + digits(ph)); el.removeAttribute("hidden"); }
        else el.setAttribute("hidden", "");
      } else if (key === "whatsapp") {
        if (B.whatsapp) { el.setAttribute("href", "https://wa.me/" + digits(B.whatsapp)); el.removeAttribute("hidden"); }
        else el.setAttribute("hidden", "");
      } else if (key === "email") {
        if (B.email) { el.setAttribute("href", "mailto:" + B.email); el.removeAttribute("hidden"); }
        else el.setAttribute("hidden", "");
      } else if (key === "maps") {
        if (B.mapsUrl) { el.setAttribute("href", B.mapsUrl); el.removeAttribute("hidden"); }
        else el.setAttribute("hidden", "");
      }
    });

    var wa = document.getElementById("float-wa");
    if (wa) {
      if (B.whatsapp) { wa.setAttribute("href", "https://wa.me/" + digits(B.whatsapp) + "?text=" + encodeURIComponent("Hello " + B.name + ", I would like a quotation.")); wa.removeAttribute("hidden"); }
      else wa.setAttribute("hidden", "");
    }
  }

  /* ----- product card ----- */
  function catLabel(cat) { return t("products.cat." + cat); }

  function cardHTML(p) {
    return '<article class="card">' +
      '<a class="card__media" href="product.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(I.localize(p.name)) + '">' +
        '<img src="' + esc(p.img) + '" alt="' + esc(I.localize(p.name)) + '" loading="lazy">' +
        '<span class="card__tag">' + esc(catLabel(p.category)) + "</span>" +
      "</a>" +
      '<div class="card__body">' +
        "<h3>" + esc(I.localize(p.name)) + "</h3>" +
        "<p>" + esc(I.localize(p.blurb)) + "</p>" +
        '<div class="card__foot">' +
          '<span class="card__price">' + esc(t("common.requestQuote")) + "</span>" +
          '<a class="link-arrow" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(t("common.details")) + ICON.arrow + "</a>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function renderHomeCategories() {
    var mount = document.getElementById("home-categories");
    if (!mount) return;
    mount.innerHTML = SN.products.slice(0, 8).map(cardHTML).join("");
  }

  function renderOtherCategories() {
    var mount = document.getElementById("other-categories");
    if (!mount) return;
    mount.innerHTML = SN.otherCategories.map(function (c) {
      return '<span class="chip">' + esc(I.localize(c)) + "</span>";
    }).join("");
  }

  /* ----- products page ----- */
  var state = { q: "", cat: "all" };

  function matches(p) {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = (I.localize(p.name) + " " + I.localize(p.blurb) + " " + catLabel(p.category)).toLowerCase();
    return hay.indexOf(state.q.toLowerCase()) > -1;
  }

  function renderProducts() {
    var mount = document.getElementById("product-grid");
    if (!mount) return;
    var list = SN.products.filter(matches);
    var countEl = document.getElementById("result-count");
    if (countEl) countEl.textContent = t("products.count", { n: list.length });
    if (!list.length) {
      mount.innerHTML = '<div class="empty" style="grid-column:1/-1">' + esc(t("products.none")) + "</div>";
      return;
    }
    mount.innerHTML = list.map(cardHTML).join("");
  }

  function initProductsPage() {
    var search = document.getElementById("product-search");
    var filters = document.getElementById("product-filters");
    if (!filters) return;
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      state.cat = btn.getAttribute("data-cat");
      filters.querySelectorAll("button[data-cat]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderProducts();
    });
    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value.trim();
        renderProducts();
      });
    }
  }

  /* ----- product detail ----- */
  function specRows(p) {
    return p.specs.map(function (k) {
      var val = p.values && p.values[k] ? p.values[k] : null;
      return "<tr><th scope=\"row\">" + esc(t("spec." + k)) + "</th><td>" + valueOrDefault(val, true) + "</td></tr>";
    }).join("");
  }

  function renderProductDetail() {
    var mount = document.getElementById("product-detail");
    if (!mount) return;
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    var p = SN.products.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      mount.innerHTML = '<div class="empty" style="grid-column:1/-1">' + esc(t("product.notfound")) + ' <a href="products.html">' + esc(t("nav.products")) + "</a></div>";
      return;
    }
    document.querySelectorAll("[data-product-name]").forEach(function (el) { el.textContent = I.localize(p.name); });
    document.title = I.localize(p.name) + " \u2013 " + B.name;

    var rows = "<tr><th scope=\"row\">" + esc(t("spec.category")) + "</th><td>" + esc(catLabel(p.category)) + "</td></tr>" + specRows(p);

    mount.innerHTML =
      '<div class="product-detail__media"><img src="' + esc(p.img) + '" alt="' + esc(I.localize(p.name)) + '"></div>' +
      "<div>" +
        '<span class="pill">' + esc(catLabel(p.category)) + "</span>" +
        "<h1>" + esc(I.localize(p.name)) + "</h1>" +
        "<p>" + esc(I.localize(p.blurb)) + "</p>" +
        '<div class="price-note">' + esc(t("product.price.note")) + "</div>" +
        '<table class="spec-table"><caption>' + esc(t("product.specs")) + "</caption><tbody>" + rows + "</tbody></table>" +
        '<a class="btn btn-primary" href="quote.html?product=' + encodeURIComponent(p.id) + '">' + esc(t("product.req")) + ICON.arrow + "</a>" +
        '<p class="rep-note">' + esc(t("common.representative")) + "</p>" +
      "</div>";

    var rel = SN.products.filter(function (x) { return x.category === p.category && x.id !== p.id; }).slice(0, 3);
    var relMount = document.getElementById("related");
    if (relMount && rel.length) {
      relMount.innerHTML = "<h2>" + esc(t("product.related")) + '</h2><div class="grid grid--3">' + rel.map(cardHTML).join("") + "</div>";
    }
  }

  /* ----- quote form ----- */
  function productOptionsHTML() {
    return '<option value="">' + esc(t("form.product.select")) + "</option>" +
      SN.products.map(function (p) {
        return '<option value="' + esc(p.id) + '">' + esc(I.localize(p.name)) + "</option>";
      }).join("");
  }

  function updateSubmitLabel() {
    var btn = document.getElementById("submit-wa");
    if (!btn) return;
    btn.textContent = B.whatsapp ? t("form.submit.whatsapp") : (B.email ? t("form.submit.email") : t("form.submit.whatsapp"));
  }

  function initQuoteForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;
    updateSubmitLabel();
    var select = document.getElementById("f-product");
    if (select) {
      select.insertAdjacentHTML("beforeend", productOptionsHTML());
      var pre = new URLSearchParams(location.search).get("product");
      if (pre && SN.products.some(function (x) { return x.id === pre; })) select.value = pre;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = document.getElementById("form-error");
      var name = form.elements["name"].value.trim();
      var phone = form.elements["phone"].value.trim();
      if (!name || !phone) {
        if (err) { err.textContent = t("form.required"); err.classList.add("show"); }
        return;
      }
      if (err) err.classList.remove("show");

      var lines = [
        B.name + " \u2014 " + t("form.summary"),
        t("form.name") + ": " + name,
        t("form.phone") + ": " + phone
      ];
      var email = form.elements["email"].value.trim();
      if (email) lines.push(t("form.email") + ": " + email);
      var sel = form.elements["product"];
      var prod = sel.value ? sel.options[sel.selectedIndex].text : "";
      if (prod) lines.push(t("form.product") + ": " + prod);
      var qty = form.elements["qty"].value.trim();
      if (qty) lines.push(t("form.qty") + ": " + qty);
      var loc = form.elements["location"].value.trim();
      if (loc) lines.push(t("form.location") + ": " + loc);
      var msg = form.elements["message"].value.trim();
      if (msg) lines.push(t("form.message") + ": " + msg);
      var text = lines.join("\n");

      var summary = document.getElementById("form-summary");
      if (summary) {
        summary.innerHTML = "<h4>" + esc(t("form.summary")) + "</h4><div>" + esc(text) + "</div>";
        summary.classList.add("show");
      }

      var whatsappBtn = document.getElementById("submit-wa");
      if (B.whatsapp) {
        window.open("https://wa.me/" + digits(B.whatsapp) + "?text=" + encodeURIComponent(text), "_blank");
        return;
      }
      if (B.email) {
        location.href = "mailto:" + B.email + "?subject=" + encodeURIComponent(B.name + " \u2014 " + t("form.summary")) + "&body=" + encodeURIComponent(text);
        return;
      }
      if (summary) {
        summary.insertAdjacentHTML("afterbegin", '<p class="notice" style="margin-bottom:12px">' + esc(t("form.pending")) + "</p>");
      }
    });
  }

  /* ----- contact ----- */
  function initContactMap() {
    var map = document.getElementById("map-embed");
    if (!map) return;
    if (B.mapsEmbedUrl) {
      map.innerHTML = '<iframe title="' + esc(B.name) + '" src="' + esc(B.mapsEmbedUrl) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    } else {
      map.innerHTML = "<p>" + esc(t("contact.map.pending")) + "</p>";
    }
  }

  /* ----- footer location map ----- */
  function initFooterMap() {
    var column = document.querySelector(".footer__grid > div:last-child");
    // Skip the contact page: it already shows the map.
    if (!column || !B.mapsEmbedUrl || document.getElementById("map-embed")) return;
    var box = document.getElementById("footer-location");
    if (!box) {
      box = document.createElement("div");
      box.id = "footer-location";
      box.className = "footer__location";
      box.innerHTML = '<iframe src="' + esc(B.mapsEmbedUrl) + '" title="' + esc(B.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        (B.mapsUrl ? '<a class="link-arrow" href="' + esc(B.mapsUrl) + '" target="_blank" rel="noopener"></a>' : "");
      column.appendChild(box);
    }
    // Text is set on every render so it follows the chosen language.
    var link = box.querySelector("a");
    if (link) link.textContent = t("contact.dir");
  }

  /* ----- nav / lang ----- */
  function initHeader() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.innerHTML = ICON.menu;
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function initLangMenu() {
    var wraps = document.querySelectorAll("[data-lang]");
    wraps.forEach(function (wrap) {
      var btn = wrap.querySelector(".lang__btn");
      var menu = wrap.querySelector(".lang__menu");
      if (!btn || !menu) return;
      var globe = btn.querySelector("[data-icon]");
      if (globe) globe.outerHTML = ICON.globe;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", menu.classList.contains("open"));
      });
    });
    document.addEventListener("click", function () { document.querySelectorAll(".lang__menu.open").forEach(function (m) { m.classList.remove("open"); }); });
    document.querySelectorAll("[data-setlang]").forEach(function (b) {
      b.addEventListener("click", function () {
        I.setLang(b.getAttribute("data-setlang"));
        document.querySelectorAll("[data-setlang]").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x.getAttribute("data-setlang") === I.getLang()));
        });
      });
    });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  function renderAll() {
    bindStatic();
    renderHomeCategories();
    renderOtherCategories();
    renderProducts();
    renderProductDetail();
    initContactMap();
    initFooterMap();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initLangMenu();
    initProductsPage();
    initQuoteForm();
    initYear();
    renderAll();
  });

  window.addEventListener("sn:lang", function () {
    renderAll();
    updateSubmitLabel();
    var select = document.getElementById("f-product");
    if (select) {
      var cur = select.value;
      select.innerHTML = productOptionsHTML();
      select.value = cur;
    }
  });
})();

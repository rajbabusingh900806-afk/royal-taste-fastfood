/* =========================================================
   Royal Taste Restaurant – JavaScript
   ---------------------------------------------------------
   1. EDIT THE CONFIG BELOW to change contact details.
   2. Everything else works automatically.
   ========================================================= */

const CONFIG = {
  restaurantName: "Royal Taste Restaurant",

  // WhatsApp number: country code + number, digits only (no +, spaces or dashes).
  // Example for India: "919876543210"
  whatsappNumber: "910000000000",

  // Message pre-filled when a visitor taps any WhatsApp button
  whatsappMessage: "Hello Royal Taste! I would like to make a reservation.",

  phoneDisplay: "+91 00000 00000",
  phoneLink: "+910000000000",      // used for tel: links
  email: "hello@example.com",

  // Paste a Google Maps share link here for the "Get Directions" button
  mapsUrl: "https://www.google.com/maps",

  // Optional: paste a Google Maps embed URL (Share > Embed a map > copy the src value)
  mapsEmbedUrl: ""
};

(function () {
  "use strict";

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const waLink = (text) =>
    "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text);

  /* ---------- Apply CONFIG to the page ---------- */
  $$("[data-whatsapp]").forEach((el) => {
    el.href = waLink(CONFIG.whatsappMessage);
    el.target = "_blank";
    el.rel = "noopener";
  });

  const setLink = (id, href, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = href;
    if (text) el.textContent = text;
  };
  setLink("callLink", "tel:" + CONFIG.phoneLink);
  setLink("phoneText", "tel:" + CONFIG.phoneLink, CONFIG.phoneDisplay);
  setLink("emailText", "mailto:" + CONFIG.email, CONFIG.email);
  setLink("footerCall", "tel:" + CONFIG.phoneLink);
  setLink("footerMail", "mailto:" + CONFIG.email);
  setLink("mapsLink", CONFIG.mapsUrl);

  if (CONFIG.mapsEmbedUrl) {
    const card = $(".map-card");
    if (card) {
      card.innerHTML =
        '<iframe src="' + CONFIG.mapsEmbedUrl + '" loading="lazy" ' +
        'referrerpolicy="no-referrer-when-downgrade" title="Map to ' +
        CONFIG.restaurantName + '"></iframe>';
    }
  }

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sample image fallback ----------
     If an image file is missing, show a tasteful placeholder so the
     layout still looks complete. Drop real photos into /images using
     the same file names and they will replace these automatically. */
  function placeholderFor(img) {
    const w = img.getAttribute("width") || 800;
    const h = img.getAttribute("height") || 600;
    const label = (img.alt || "Sample image").replace(/[<>&"]/g, "");
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h +
      '" viewBox="0 0 ' + w + " " + h + '">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#2a2018"/><stop offset="1" stop-color="#120e0b"/></linearGradient>' +
      '<radialGradient id="r" cx=".5" cy=".5" r=".6">' +
      '<stop offset="0" stop-color="#d4a64a" stop-opacity=".22"/>' +
      '<stop offset="1" stop-color="#d4a64a" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="100%" height="100%" fill="url(#g)"/>' +
      '<rect width="100%" height="100%" fill="url(#r)"/>' +
      '<g fill="none" stroke="#d4a64a" stroke-opacity=".7" stroke-width="3">' +
      '<circle cx="' + w / 2 + '" cy="' + h * 0.44 + '" r="' + Math.min(w, h) * 0.13 + '"/>' +
      '<circle cx="' + w / 2 + '" cy="' + h * 0.44 + '" r="' + Math.min(w, h) * 0.085 + '" stroke-opacity=".4"/></g>' +
      '<text x="50%" y="' + h * 0.68 + '" fill="#f0cf84" font-family="Georgia,serif" ' +
      'font-size="' + Math.max(16, Math.min(w, h) * 0.04) + '" text-anchor="middle">' + label + "</text>" +
      '<text x="50%" y="' + h * 0.75 + '" fill="#b3a89a" font-family="Arial,sans-serif" ' +
      'font-size="' + Math.max(12, Math.min(w, h) * 0.028) + '" text-anchor="middle">Sample image – replace in /images</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function applyFallback(img) {
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = placeholderFor(img);
  }

  $$("img").forEach((img) => {
    img.addEventListener("error", () => applyFallback(img));
    // Handle images that failed before this script ran
    if (img.complete && img.naturalWidth === 0) applyFallback(img);
  });

  /* ---------- Header: scrolled state ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const nav = $("#nav");
  const toggle = $("#navToggle");

  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setNav(false);
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = $$("main section[id]");
  const links = $$(".nav-link");

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === "#" + id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = $$(".reveal");

  // Stagger siblings slightly for a smoother entrance
  revealEls.forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((c) =>
      c.classList.contains("reveal")
    );
    el.style.setProperty("--d", Math.min(siblings.indexOf(el), 5) * 0.08 + "s");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Menu category filter ---------- */
  const tabs = $$(".tab");
  const dishes = $$(".dish-card");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      dishes.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hide", !show);
        if (show) card.classList.add("visible");
      });
    });
  });

  /* ---------- Reservation form -> WhatsApp ---------- */
  const form = $("#reserveForm");
  const msg = $("#formMsg");

  if (form) {
    // Prevent picking past dates
    const dateInput = form.elements["date"];
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const required = ["name", "date", "time"];
      let valid = true;

      required.forEach((field) => {
        const input = form.elements[field];
        const ok = String(data.get(field) || "").trim() !== "";
        input.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        msg.textContent = "Please fill in your name, date and time.";
        return;
      }

      const lines = [
        "Hello " + CONFIG.restaurantName + "! I would like to reserve a table.",
        "Name: " + data.get("name"),
        "Date: " + data.get("date"),
        "Time: " + data.get("time"),
        "Guests: " + data.get("guests")
      ];
      const notes = String(data.get("notes") || "").trim();
      if (notes) lines.push("Notes: " + notes);

      msg.textContent = "Opening WhatsApp to send your request...";
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
      form.reset();
    });

    form.addEventListener("input", (e) => e.target.classList.remove("invalid"));
  }
})();

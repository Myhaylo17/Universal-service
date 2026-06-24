/* ============================================================
   Універсальна Майстерня — script.js
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Поточний рік у футері ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Перемикач мови UA / RU ---------- */
  var TITLES = {
    uk: "Універсальна Майстерня — ремонт електросамокатів, моноколіс, гіроскутерів · Дніпро",
    ru: "Универсальная Мастерская — ремонт электросамокатов, моноколёс, гироскутеров · Днепр"
  };

  function applyLang(lang) {
    if (lang !== "uk" && lang !== "ru") lang = "uk";
    var attr = lang === "ru" ? "data-ru" : "data-ua";

    document.querySelectorAll("[data-ua], [data-ru]").forEach(function (el) {
      var val = el.getAttribute(attr);
      if (val !== null) el.textContent = val;
    });

    document.documentElement.lang = lang === "ru" ? "ru" : "uk";
    if (TITLES[lang]) document.title = TITLES[lang];

    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem("um-lang", lang); } catch (e) {}
  }

  var savedLang = "uk";
  try { savedLang = localStorage.getItem("um-lang") || "uk"; } catch (e) {}
  applyLang(savedLang);

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  /* ---------- Шапка: фон при скролі ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Мобільне меню ---------- */
  var burger = document.getElementById("burger");
  var links = document.getElementById("navLinks");

  function closeMenu() {
    if (!burger || !links) return;
    links.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }

  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  /* ---------- Поява блоків при скролі ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + "ms";
      io.observe(el);
    });
  }
})();
/* ============================================================
   script.js  -  simple JavaScript for the portfolio
   Each part below is one small feature. Everything is commented
   so it is easy to explain.
   ============================================================ */

/* 1. MOBILE MENU: the hamburger button opens and closes the nav */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");              // add or remove the "open" class
  menuBtn.setAttribute("aria-expanded", isOpen);            // helps screen readers
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after tapping a link (on phones)
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* 2. HEADER SHADOW + BACK-TO-TOP BUTTON: react to scrolling */
const header = document.querySelector(".site-header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  header.classList.toggle("scrolled", window.scrollY > 10);   // shadow after scrolling a little
  toTop.classList.toggle("show", window.scrollY > 500);       // show button after scrolling more
});

/* 3. ACTIVE NAV LINK: highlight the link of the section you are viewing */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });                      // triggers near the middle of the screen

sections.forEach(function (section) { spy.observe(section); });

/* 4. SCROLL ANIMATIONS: fade items in (and fill skill bars) when they appear */
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries, observer) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);                       // only animate once
    }
  });
}, { threshold: 0.15 });

reveals.forEach(function (item) { revealObserver.observe(item); });

/* 5. FOOTER YEAR: updates by itself every year */
document.getElementById("year").textContent = new Date().getFullYear();

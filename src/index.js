import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu-page.js";
import loadAbout from "./about.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initial page load
  loadPage("home");

  // Nav button events
  const homeBtn = document.querySelector("#homeBtn");
  const menuBtn = document.querySelector("#menuBtn");
  const aboutBtn = document.querySelector("#aboutBtn");

  homeBtn.addEventListener("click", () => loadPage("home"));
  menuBtn.addEventListener("click", () => loadPage("menu"));
  aboutBtn.addEventListener("click", () => loadPage("about"));
});

// Page handling function
function loadPage(tab) {
  if (tab.toLowerCase() === "home") {
    loadHome();

    const viewMenuBtn = document.querySelector(
      ".headline > div > button:last-child"
    );

    if (viewMenuBtn) {
      viewMenuBtn.addEventListener("click", () => loadPage("menu"));
    }
  } else if (tab.toLowerCase() === "menu") {
    loadMenu();
  } else if (tab.toLowerCase() === "about") {
    loadAbout();
  }

  const orderNowBtn = document.querySelector(".order-btn");

  if (orderNowBtn) {
    orderNowBtn.addEventListener("click", () => {
      window.open("https://www.grab.com", "_blank");
    });
  }
}

console.log("JavaScript Loaded ✅");

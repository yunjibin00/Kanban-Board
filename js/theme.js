import { THEME_KEY } from "./constants.js";

const themeBtn = document.querySelector("#themeBtn");
const root = document.documentElement;

if (localStorage.getItem(THEME_KEY) === "dark") {
  root.setAttribute("data-theme", "dark");
}

themeBtn.addEventListener("click", () => {
  if (root.getAttribute("data-theme") === "dark") {
    root.removeAttribute("data-theme");
    localStorage.setItem(THEME_KEY, "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem(THEME_KEY, "dark");
  }
});

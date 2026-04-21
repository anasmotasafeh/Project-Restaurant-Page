
import {home} from "./home.js"
import {menu} from "./menu.js"
import {contact} from "./contact.js"

const nav = document.querySelector("nav");

nav.addEventListener("click", (e) => {
  if (e.target.textContent === "Home")home();
  if (e.target.textContent === "Menu")menu();
  if (e.target.textContent === "Contact")contact();
});
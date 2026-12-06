/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057

Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
*/

// ============================
// IMPORT MODULES
// ============================

import { initAnatomy } from "./js/anatomy.js";

import { initAI } from "./js/ai.js";

import { initValidation } from "./js/validation.js";

import { initQuiz, startQuiz } from "./js/quiz.js";

import {
    initNewsletter,
    initFooterLinks
} from "./js/newsletter.js";

// ============================
// INITIALIZE WEBSITE
// ============================

initAnatomy();

initAI();

initQuiz();

initValidation(startQuiz);

initNewsletter();

initFooterLinks();

// ============================
// MOBILE NAVIGATION
// ============================

const menuButton = document.getElementById(
    "menu-button"
);

const navLinks = document.getElementById(
    "nav-links"
);

function closeMenu() {

    navLinks.classList.remove("open");

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

}

menuButton.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle(
        "open"
    );

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener(
        "click",
        closeMenu
    );

});

window.addEventListener(
    "resize",
    closeMenu
);

console.log(
    "Website initialized successfully"
);
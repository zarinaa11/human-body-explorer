
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: app.js
*/

// 1. ҚАЖЕТТІ МОДУЛЬДЕРДІ ИМПОРТТАУ
import { initAnatomy } from "./js/anatomy.js";
import { initAI } from "./js/ai.js";
import { initValidation } from "./js/validation.js";
import { initQuiz, startQuiz } from "./js/quiz.js";
import { initNewsletter } from "./js/newsletter.js";

// 2. САЙТ ФУНКЦИЯЛАРЫН ІСКЕ ҚОСУ
initAnatomy();             // Интерактивті органдар
initAI();                  // Anatomy AI чаты
initQuiz();                // Quiz батырмалары
initValidation(startQuiz); // Форманы тексеру және Quiz бастау
initNewsletter();          // Email validation

// 3. МОБИЛЬДІ МӘЗІР
// Мәзірдің HTML элементтерін алу
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

// Мәзірді жабу функциясы
function closeMenu() {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
}

// Батырманы басқанда мәзірді ашу немесе жабу
menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Сілтемені басқанда мәзірді жабу
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Экран өлшемі өзгергенде мәзірді жабу
window.addEventListener("resize", closeMenu);

// Сайттың іске қосылғанын хабарлау
console.log("Website initialized successfully");

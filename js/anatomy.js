
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: anatomy.js
*/

// Органдар туралы деректерді импорттау
import { organs } from "./data.js";

// 1. ТАҢДАЛҒАН ОРГАНДЫ ӨЗГЕРТУ
function selectOrgan(key) {
    // Таңдалған органның деректерін алу
    const organ = organs[key];
    if (!organ) {
        return;
    }
    // Органның ақпаратын жаңарту
    document.getElementById("organ-name").textContent = organ.name;
    document.getElementById("organ-subtitle").textContent = organ.subtitle;
    document.getElementById("organ-description").textContent = organ.description;
    document.getElementById("organ-fact").textContent = organ.fact;
    // Органның суретін өзгерту
    const image = document.getElementById("organ-image");
    image.className = "organ-art " + key;
    image.setAttribute("aria-label", organ.name + " illustration");
    // Ақпарат панелінің түстерін өзгерту
    const detail = document.getElementById("organ-detail");
    detail.style.setProperty("--accent", organ.color);
    detail.style.setProperty("--tint", organ.tint);
    // AI бөліміне өтетін сілтеменің мәтінін жаңарту
    document.getElementById("organ-learn-more").textContent =
        "Learn more about the " + organ.name.toLowerCase() + " →";
    // Таңдалған карточканы ерекшелеу
    document.querySelectorAll(".organ-card").forEach(card => {
        const selected = card.dataset.organ === key;
        card.classList.toggle("active", selected);
        card.setAttribute("aria-pressed", String(selected));
    });
    // Таңдалған hotspot нүктесін ерекшелеу
    document.querySelectorAll(".hotspot").forEach(hotspot => {
        const selected = hotspot.dataset.organ === key;
        hotspot.classList.toggle("selected", selected);
        hotspot.setAttribute("aria-pressed", String(selected));
        // Бұрынғы орган атауын өшіру
        const oldLabel = hotspot.querySelector("b");
        if (oldLabel) {
            oldLabel.remove();
        }
        // Таңдалған органның атауын көрсету
        if (selected) {
            const label = document.createElement("b");
            label.textContent = organ.name;
            hotspot.appendChild(label);
        }
    });
    // Таңдалған органды консольге шығару
    console.log("Selected organ:", organ.name);
}

// 2. АЛТЫ ОРГАННЫҢ КАРТОЧКАСЫН ЖАСАУ
function renderOrganCards() {
    // Карточкалар контейнерін алу
    const grid = document.getElementById("organ-grid");
    if (!grid) {
        console.error("Organ grid not found!");
        return;
    }
    // Бұрынғы карточкаларды тазарту
    grid.innerHTML = "";
    // Органдардың орналасу реті
    const organOrder = ["brain", "heart", "lungs", "stomach", "liver", "kidneys"];
    // Әр органға жеке карточка жасау
    organOrder.forEach(key => {
        const organ = organs[key];
        if (!organ) {
            return;
        }
        // Карточка батырмасын жасау
        const card = document.createElement("button");
        card.type = "button";
        card.className = "organ-card";
        card.dataset.organ = key;
        card.setAttribute("aria-pressed", "false");
        // Карточканың жеке түстерін орнату
        card.style.setProperty("--accent", organ.color);
        card.style.setProperty("--tint", organ.tint);
        // Орган суретінің элементін жасау
        const image = document.createElement("div");
        image.className = "organ-art " + key;
        image.setAttribute("role", "img");
        image.setAttribute("aria-label", organ.name + " illustration");
        // Органның атауы мен қысқаша сипаттамасы
        const text = document.createElement("span");
        const name = document.createElement("b");
        name.textContent = organ.name;
        const subtitle = document.createElement("small");
        subtitle.textContent = organ.subtitle;
        text.append(name, subtitle);
        // Бағыттауыш белгісін жасау
        const arrow = document.createElement("i");
        arrow.textContent = "→";
        arrow.setAttribute("aria-hidden", "true");
        // Барлық элементтерді карточкаға қосу
        card.append(image, text, arrow);
        // Карточканы басқанда органды таңдау
        card.addEventListener("click", () => {
            selectOrgan(key);
        });
        // Дайын карточканы сайтқа қосу
        grid.appendChild(card);
    });
    // Жасалған карточкалар санын көрсету
    console.log("Organ cards created:", grid.children.length);
}

// 3. INTERACTIVE ANATOMY БӨЛІМІН ІСКЕ ҚОСУ
export function initAnatomy() {
    // Алты органның карточкасын жасау
    renderOrganCards();
    // Барлық hotspot нүктелерін алу
    const hotspots = document.querySelectorAll(".hotspot");
    // Нүктені басқанда тиісті органды таңдау
    hotspots.forEach(hotspot => {
        hotspot.addEventListener("click", function () {
            const key = hotspot.dataset.organ;
            selectOrgan(key);
        });
    });
    // Бастапқыда жүректі таңдау
    selectOrgan("heart");
    // Модульдің іске қосылғанын хабарлау
    console.log("Anatomy initialized:", hotspots.length + " hotspots");
}

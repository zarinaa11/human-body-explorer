
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: newsletter.js
*/

// Newsletter формасын іске қосу
export function initNewsletter() {
    // HTML элементтерін алу
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("newsletter-email");
    const error = document.getElementById("newsletter-error");
    const success = document.getElementById("newsletter-success");
    // Элементтердің бар екенін тексеру
    if (!form || !input || !error || !success) {
        console.error("Newsletter elements not found");
        return;
    }
    // 1. EMAIL VALIDATION
    function validateEmail() {
        // Email шетіндегі бос орындарды жою
        const email = input.value.trim();
        // Email форматын тексеретін Regular Expression
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let message = "";
        // Бос немесе қате email-ды тексеру
        if (email === "") {
            message = "Please enter your email address.";
        } else if (!pattern.test(email) || email.length > 120) {
            message = "Please enter a valid email address.";
        }
        // Қате хабарламасын көрсету
        error.textContent = message;
        // Email дұрыс немесе қате болса, CSS класын өзгерту
        input.classList.toggle("invalid", Boolean(message));
        input.classList.toggle("valid", !message);
        // Accessibility: енгізілген мәннің күйін көрсету
        if (message) {
            input.setAttribute("aria-invalid", "true");
        } else {
            input.removeAttribute("aria-invalid");
        }
        // Email дұрыс болса true қайтару
        return !message;
    }
    // 2. ФОРМАНЫ ЖІБЕРУ
    form.addEventListener("submit", event => {
        // Беттің қайта жүктелуін тоқтату
        event.preventDefault();
        success.textContent = "";
        // Email қате болса, жіберуді тоқтату
        if (!validateEmail()) {
            input.focus();
            return;
        }
        // Сәтті тексерілгенін хабарлау
        success.textContent =
            "Thank you! Your email is valid. This is a demo subscription; no emails will be sent.";
        // Форманы бастапқы күйге қайтару
        form.reset();
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
    });
    // 3. МӘТІН ӨЗГЕРГЕНДЕ ХАБАРЛАМАЛАРДЫ ТАЗАРТУ
    input.addEventListener("input", () => {
        error.textContent = "";
        success.textContent = "";
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
    });
    // 4. INPUT-ТАН ШЫҚҚАНДА EMAIL-ДЫ ТЕКСЕРУ
    input.addEventListener("blur", validateEmail);
    // Модульдің іске қосылғанын хабарлау
    console.log("Newsletter initialized successfully");
}

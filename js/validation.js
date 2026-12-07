
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: validation.js
*/

// HTML элементін ID арқылы алу
const byId = id => document.getElementById(id);

// Рұқсат етілген Quiz тақырыптары
const topics = [
    "all", "organs", "nervous", "circulatory",
    "respiratory", "digestive", "skeletal", "muscular"
];

// 1. VALIDATION НӘТИЖЕСІН КӨРСЕТУ
function check(input, errorId, message) {
    // Дұрыс немесе қате мәнге сәйкес CSS класын қосу
    input.classList.toggle("invalid", Boolean(message));
    input.classList.toggle("valid", !message);
    // Accessibility үшін қате күйін белгілеу
    if (message) {
        input.setAttribute("aria-invalid", "true");
    } else {
        input.removeAttribute("aria-invalid");
    }
    // Қате хабарламасын көрсету
    byId(errorId).textContent = message;
    return !message;
}

// 2. АТЫ-ЖӨНІН ТЕКСЕРУ
function validateName() {
    const input = byId("full-name");
    // Мәтін шетіндегі бос орындарды жою
    const name = input.value.trim();
    let error = "";
    // Аты-жөні бос болмауы керек
    if (!name) {
        error = "Please enter your full name.";
    } else if (name.length < 2 || name.length > 60) {
        // Аты-жөні 2–60 таңбадан тұруы керек
        error = "Name must contain 2–60 characters.";
    } else if (
        !/^[\p{L}\p{M}\s'’\-]+$/u.test(name) ||
        !/\p{L}/u.test(name)
    ) {
        // Regular Expression арқылы аты-жөнін тексеру
        error = "Please enter a name using letters.";
    }
    return check(input, "name-error", error);
}

// 3. ТАҚЫРЫПТЫ ТЕКСЕРУ
function validateTopic() {
    const input = byId("quiz-topic");
    // Таңдалған тақырып тізімде бар ма?
    return check(
        input,
        "topic-error",
        topics.includes(input.value) ? "" : "Please choose a topic."
    );
}

// 4. СҰРАҚ САНЫН ТЕКСЕРУ
function validateCount() {
    // Таңдалған radio батырмасын алу
    const selected = document.querySelector('#quiz-form input[name="count"]:checked');
    const group = byId("question-count");
    // Тек 5, 10 немесе 15 сұраққа рұқсат беру
    const valid = selected && ["5", "10", "15"].includes(selected.value);
    group.classList.toggle("invalid", !valid);
    // Қате күйін белгілеу
    if (valid) {
        group.removeAttribute("aria-invalid");
    } else {
        group.setAttribute("aria-invalid", "true");
    }
    // Қате хабарламасын көрсету
    byId("count-error").textContent = valid
        ? ""
        : "Please choose 5, 10, or 15 questions.";
    return Boolean(valid);
}

// 5. ҚИЫНДЫҚ ДЕҢГЕЙІН ТЕКСЕРУ
function validateDifficulty() {
    const group = document.querySelector(".difficulty-group");
    const selected = document.querySelector('#quiz-form input[name="difficulty"]:checked');
    // Easy, Medium немесе Hard таңдалғанын тексеру
    const valid = selected && ["easy", "medium", "hard"].includes(selected.value);
    group.classList.toggle("invalid", !valid);
    if (valid) {
        group.removeAttribute("aria-invalid");
    } else {
        group.setAttribute("aria-invalid", "true");
    }
    // Қате хабарламасын көрсету
    byId("difficulty-error").textContent = valid
        ? ""
        : "Please choose a difficulty level.";
    return Boolean(valid);
}

// 6. VALIDATION МОДУЛІН ІСКЕ ҚОСУ
export function initValidation(onSuccess) {
    // Quiz формасы мен сәттілік хабарламасын алу
    const form = byId("quiz-form");
    const success = byId("form-success");
    // Қажетті элементтердің бар екенін тексеру
    if (!form || !success) {
        console.error("Quiz form elements not found");
        return;
    }
    // Аты-жөні өрісінен шыққанда тексеру
    byId("full-name").addEventListener("blur", validateName);
    // Тақырып өзгергенде тексеру
    byId("quiz-topic").addEventListener("change", validateTopic);
    // Сұрақ саны өзгергенде тексеру
    form.querySelectorAll('input[name="count"]').forEach(input => {
        input.addEventListener("change", validateCount);
    });
    // Қиындық деңгейі өзгергенде тексеру
    form.querySelectorAll('input[name="difficulty"]').forEach(input => {
        input.addEventListener("change", validateDifficulty);
    });
    // Форманы жіберу
    form.addEventListener("submit", event => {
        // Беттің қайта жүктелуін тоқтату
        event.preventDefault();
        success.textContent = "";
        // Барлық өрістерді тексеру
        const checks = [
            validateName(),
            validateTopic(),
            validateCount(),
            validateDifficulty()
        ];
        // Бір өріс қате болса, Quiz-ді бастамау
        if (!checks.every(Boolean)) {
            const firstInvalid =
                form.querySelector("input.invalid, select.invalid") ||
                form.querySelector("fieldset.invalid input");
            // Бірінші қате өріске курсорды қою
            firstInvalid?.focus();
            return;
        }
        // Ойыншының деректері мен Quiz параметрлерін жинау
        const player = {
            name: byId("full-name").value.trim(),
            topic: byId("quiz-topic").value,
            count: Number(form.querySelector('input[name="count"]:checked').value),
            difficulty: form.querySelector('input[name="difficulty"]:checked').value
        };
        // Қайталанған жіберуді болдырмау
        const submit = form.querySelector('button[type="submit"]');
        submit.disabled = true;
        // Сәтті тексерілгенін хабарлау
        success.textContent = "Success! Your quiz is ready.";
        // 500 миллисекундтан кейін Quiz-ді бастау
        setTimeout(() => {
            try {
                onSuccess(player);
            } finally {
                // Батырманы қайта қосып, хабарламаны тазарту
                submit.disabled = false;
                success.textContent = "";
            }
        }, 500);
    });
    console.log("Form validation initialized successfully");
}

// 7. VALIDATION КҮЙІН ТАЗАРТУ
export function resetValidation() {
    const form = byId("quiz-form");
    // Дұрыс және қате күйінің CSS кластарын өшіру
    form.querySelectorAll(".invalid, .valid").forEach(element => {
        element.classList.remove("invalid", "valid");
        element.removeAttribute("aria-invalid");
    });
    // Барлық қате хабарламаларын тазарту
    form.querySelectorAll(".field-error").forEach(error => {
        error.textContent = "";
    });
    // Сәттілік хабарламасын тазарту
    byId("form-success").textContent = "";
}

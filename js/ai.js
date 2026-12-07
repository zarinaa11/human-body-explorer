
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: ai.js
Purpose: Anatomy AI chat functionality
*/

export function initAI() {
    // HTML элементтерін алу
    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");
    const messages = document.getElementById("ai-messages");
    const sendButton = document.getElementById("ai-send");
    const clearButton = document.getElementById("ai-clear");
    const status = document.getElementById("ai-status");
    const suggestions = document.querySelectorAll("[data-ai-question]");

    // Қажетті элементтердің бар екенін тексеру
    if (!form || !input || !messages || !sendButton || !clearButton || !status) {
        console.error("Anatomy AI elements are missing.");
        return;
    }
    // AI жауап беріп жатқанын анықтау
    let isLoading = false;

    // 1. AI ЖАУАБЫН ФОРМАТТАУ
    function formatAIResponse(text) {
        // Жауапқа арналған контейнер жасау
        const container = document.createElement("div");
        container.className = "ai-formatted-content";
        // Мәтінді жолдарға бөлу
        const lines = text.split("\n");
        let currentList = null;
        // **Мәтінді** қалың қаріпке айналдыру
        function appendInline(element, value) {
            const parts = value.split(/(\*\*.+?\*\*)/g);
            parts.forEach(part => {
                if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
                    const strong = document.createElement("strong");
                    strong.textContent = part.slice(2, -2);
                    element.appendChild(strong);
                } else {
                    // Қарапайым мәтінді қауіпсіз қосу
                    element.appendChild(document.createTextNode(part));
                }
            });
        }
        // Жауаптың әр жолын өңдеу
        lines.forEach(line => {
            line = line.trim();
            // Бос жолды өткізіп жіберу
            if (!line) {
                currentList = null;
                return;
            }
            // # белгілерін тақырыпқа айналдыру
            const headingMatch = line.match(/^#{1,6}\s+(.+)$/);
            if (headingMatch) {
                currentList = null;
                const heading = document.createElement("h4");
                appendInline(heading, headingMatch[1]);
                container.appendChild(heading);
                return;
            }
            // Маркерлі және нөмірленген тізімдерді анықтау
            const bullet = line.match(/^[-*•]\s+(.+)$/);
            const numbered = line.match(/^(\d+)\.\s+(.+)$/);
            if (bullet || numbered) {
                // ol — нөмірленген, ul — маркерлі тізім
                const listType = numbered ? "ol" : "ul";
                // Қажет болса жаңа тізім жасау
                if (!currentList || currentList.tagName.toLowerCase() !== listType) {
                    currentList = document.createElement(listType);
                    if (numbered) {
                        currentList.start = Number(numbered[1]);
                    }
                    container.appendChild(currentList);
                }
                // Тізім элементін қосу
                const item = document.createElement("li");
                appendInline(item, bullet ? bullet[1] : numbered[2]);
                currentList.appendChild(item);
                return;
            }
            currentList = null;
            // Бөлгіш сызық жасау
            if (/^[-*_]{3,}$/.test(line)) {
                container.appendChild(document.createElement("hr"));
                return;
            }
            // Қарапайым абзац жасау
            const paragraph = document.createElement("p");
            appendInline(paragraph, line);
            container.appendChild(paragraph);
        });
        // Форматталған жауапты қайтару
        return container;
    }

    // 2. ЧАТҚА ХАБАРЛАМА ҚОСУ
    function addMessage(role, text) {
        // Хабарлама контейнерін жасау
        const message = document.createElement("div");
        message.className = `ai-message ${role}`;
        // Хабарлама авторын көрсету
        const label = document.createElement("span");
        label.className = "ai-message-label";
        label.textContent = role === "user" ? "You" : "✦ Anatomy AI";
        message.appendChild(label);
        // AI жауабын форматтау
        if (role === "assistant") {
            message.appendChild(formatAIResponse(text));
        } else {
            // Қолданушының сұрағын көрсету
            const content = document.createElement("p");
            content.textContent = text;
            message.appendChild(content);
        }
        // Хабарламаны чатқа қосу
        messages.appendChild(message);
        // Чатты автоматты түрде төмен жылжыту
        messages.scrollTop = messages.scrollHeight;
    }

    // 3. AI-ҒА СҰРАҚ ЖІБЕРУ
    async function askAI(question) {
        // Сұрақтың шетіндегі бос орындарды жою
        question = question.trim();
        // Қайталанған сұранысты тоқтату
        if (isLoading) {
            return;
        }
        // Алдыңғы қате хабарламасын тазарту
        status.classList.remove("error");
        status.textContent = "";
        // Сұрақ ұзындығын тексеру
        if (question.length < 2 || question.length > 1000) {
            status.textContent = "Please enter between 2 and 1000 characters.";
            status.classList.add("error");
            input.setAttribute("aria-invalid", "true");
            return;
        }
        // Жарамды сұрақты чатқа қосу
        input.removeAttribute("aria-invalid");
        addMessage("user", question);
        input.value = "";
        // Жүктелу күйін қосу
        isLoading = true;
        sendButton.disabled = true;
        clearButton.disabled = true;
        input.disabled = true;
        sendButton.textContent = "Thinking...";
        // Дайын сұрақтар батырмаларын уақытша өшіру
        suggestions.forEach(button => {
            button.disabled = true;
        });
        status.textContent = "Anatomy AI is thinking...";
        try {
            // Backend серверіне POST сұранысын жіберу
            const response = await fetch("/api/ask", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                // Сұрақты JSON форматына айналдыру
                body: JSON.stringify({
                    question: question
                })
            });
            // HTTP сұранысының сәттілігін тексеру
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Server error: ${response.status}`);
            }
            // JSON жауабын оқу
            const data = await response.json();
            // AI жауабы бос емес екенін тексеру
            if (typeof data.answer !== "string" || !data.answer.trim()) {
                throw new Error("Empty AI response.");
            }
            // Сәтті жауапты чатқа шығару
            addMessage("assistant", data.answer);
            status.textContent = "";
        } catch (error) {
            // Қате болғанда хабарлама көрсету
            status.classList.add("error");
            status.textContent = "Unable to get an answer. Please try again.";
            // Сұрақты қайта енгізу
            input.value = question;
            // Қатені консольге шығару
            console.error("Anatomy AI error:", error.message);
        } finally {
            // Сұраныс аяқталғанда батырмаларды қайта қосу
            isLoading = false;
            sendButton.disabled = false;
            clearButton.disabled = false;
            input.disabled = false;
            sendButton.textContent = "Send →";
            suggestions.forEach(button => {
                button.disabled = false;
            });
            // Курсорды енгізу өрісіне қою
            input.focus();
        }
    }

    // 4. ФОРМАНЫ ЖІБЕРУ
    form.addEventListener("submit", event => {
        // Беттің қайта жүктелуін тоқтату
        event.preventDefault();
        // Енгізілген сұрақты AI-ға жіберу
        askAI(input.value);
    });
    // Мәтін өзгергенде қате хабарламасын тазарту
    input.addEventListener("input", () => {
        if (!isLoading) {
            status.textContent = "";
            status.classList.remove("error");
        }
        input.removeAttribute("aria-invalid");
    });

    // 5. ДАЙЫН СҰРАҚТАР
    suggestions.forEach(button => {
        button.addEventListener("click", () => {
            // data-ai-question атрибутындағы сұрақты жіберу
            askAI(button.dataset.aiQuestion);
        });
    });

    // 6. ЧАТТЫ ТАЗАРТУ
    clearButton.addEventListener("click", () => {
        // Барлық хабарламаларды жою
        messages.replaceChildren();
        // Енгізу өрісі мен қателерді тазарту
        input.value = "";
        status.textContent = "";
        status.classList.remove("error");
        input.removeAttribute("aria-invalid");
        // Бастапқы сәлемдесу хабарламасын көрсету
        addMessage(
            "assistant",
            "Hello! 👋 I'm Anatomy AI. Ask me anything about the amazing human body!"
        );
    });

    // 7. ANATOMY БӨЛІМІМЕН БАЙЛАНЫС
    const learnMore = document.getElementById("organ-learn-more");
    learnMore?.addEventListener("click", () => {
        // Таңдалған органның атын алу
        const organ = document.getElementById("organ-name")?.textContent.trim();
        // Орган туралы дайын сұрақты енгізу
        if (organ && !isLoading) {
            input.value = `Tell me more about the ${organ}.`;
        }
    });

    // 8. FOOTER СІЛТЕМЕЛЕРІМЕН БАЙЛАНЫС
    document.querySelectorAll(".ai-topic").forEach(link => {
        link.addEventListener("click", () => {
            if (!isLoading) {
                // Таңдалған тақырып бойынша сұрақ дайындау
                input.value = `Tell me about the ${link.dataset.term}.`;
            }
        });
    });
    // AI модулінің іске қосылғанын хабарлау
    console.log("Anatomy AI initialized successfully");
}

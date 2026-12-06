
/*
Course: PED 379 — Web Programming
Project: Human Body Explorer
File: ai.js
Purpose: Anatomy AI chat functionality
*/

export function initAI() {

    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");
    const messages = document.getElementById("ai-messages");
    const sendButton = document.getElementById("ai-send");
    const clearButton = document.getElementById("ai-clear");
    const status = document.getElementById("ai-status");

    const suggestions = document.querySelectorAll(
        "[data-ai-question]"
    );

    if (!form || !input || !messages ||
        !sendButton || !clearButton || !status) {
        console.error("Anatomy AI elements are missing.");
        return;
    }

    let isLoading = false;

    // ============================
    // 1. FORMAT AI RESPONSES
    // ============================

    function formatAIResponse(text) {

        const container = document.createElement("div");

        container.className = "ai-formatted-content";

        const lines = text.split("\n");

        let currentList = null;

        // Bold text formatting
        function appendInline(element, value) {

            const parts = value.split(/(\*\*.+?\*\*)/g);

            parts.forEach(part => {

                if (
                    part.startsWith("**") &&
                    part.endsWith("**") &&
                    part.length > 4
                ) {

                    const strong =
                        document.createElement("strong");

                    strong.textContent = part.slice(2, -2);

                    element.appendChild(strong);

                } else {

                    element.appendChild(
                        document.createTextNode(part)
                    );
                }
            });
        }

        lines.forEach(line => {

            line = line.trim();

            if (!line) {
                currentList = null;
                return;
            }

            // Headings
            const headingMatch = line.match(
                /^#{1,6}\s+(.+)$/
            );

            if (headingMatch) {

                currentList = null;

                const heading =
                    document.createElement("h4");

                appendInline(heading, headingMatch[1]);

                container.appendChild(heading);

                return;
            }

            // Bullet and numbered lists
            const bullet = line.match(/^[-*•]\s+(.+)$/);
            const numbered = line.match(/^(\d+)\.\s+(.+)$/);

            if (bullet || numbered) {

                const listType = numbered ? "ol" : "ul";

                if (
                    !currentList ||
                    currentList.tagName.toLowerCase() !== listType
                ) {

                    currentList =
                        document.createElement(listType);

                    if (numbered) {
                        currentList.start = Number(numbered[1]);
                    }

                    container.appendChild(currentList);
                }

                const item =
                    document.createElement("li");

                appendInline(
                    item,
                    bullet ? bullet[1] : numbered[2]
                );

                currentList.appendChild(item);

                return;
            }

            currentList = null;

            // Horizontal divider
            if (/^[-*_]{3,}$/.test(line)) {

                container.appendChild(
                    document.createElement("hr")
                );

                return;
            }

            // Paragraphs
            const paragraph =
                document.createElement("p");

            appendInline(paragraph, line);

            container.appendChild(paragraph);
        });

        return container;
    }

    // ============================
    // 2. DISPLAY CHAT MESSAGES
    // ============================

    function addMessage(role, text) {

        const message = document.createElement("div");

        message.className = `ai-message ${role}`;

        const label = document.createElement("span");

        label.className = "ai-message-label";

        label.textContent =
            role === "user" ? "You" : "✦ Anatomy AI";

        message.appendChild(label);

        if (role === "assistant") {

            message.appendChild(
                formatAIResponse(text)
            );

        } else {

            const content =
                document.createElement("p");

            content.textContent = text;

            message.appendChild(content);
        }

        messages.appendChild(message);

        messages.scrollTop = messages.scrollHeight;
    }

    // ============================
    // 3. SEND QUESTION TO AI
    // ============================

    async function askAI(question) {

        question = question.trim();

        if (isLoading) {
            return;
        }

        status.classList.remove("error");
        status.textContent = "";

        // Validation
        if (
            question.length < 2 ||
            question.length > 1000
        ) {

            status.textContent =
                "Please enter between 2 and 1000 characters.";

            status.classList.add("error");

            input.setAttribute("aria-invalid", "true");

            return;
        }

        input.removeAttribute("aria-invalid");

        addMessage("user", question);

        input.value = "";

        // Loading state
        isLoading = true;

        sendButton.disabled = true;
        clearButton.disabled = true;
        input.disabled = true;

        sendButton.textContent = "Thinking...";

        suggestions.forEach(button => {
            button.disabled = true;
        });

        status.textContent =
            "Anatomy AI is thinking...";

        try {

            const response = await fetch("/api/ask", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    question: question
                })

            });

            if (!response.ok) {

                const errorData = await response.json()
                    .catch(() => ({}));

                throw new Error(
                    errorData.error ||
                    `Server error: ${response.status}`
                );
            }

            const data = await response.json();

            if (
                typeof data.answer !== "string" ||
                !data.answer.trim()
            ) {
                throw new Error("Empty AI response.");
            }

            // Success state
            addMessage("assistant", data.answer);

            status.textContent = "";

        } catch (error) {

            // Error state
            status.classList.add("error");

            status.textContent =
                "Unable to get an answer. Please try again.";

            input.value = question;

            console.error(
                "Anatomy AI error:",
                error.message
            );

        } finally {

            isLoading = false;

            sendButton.disabled = false;
            clearButton.disabled = false;
            input.disabled = false;

            sendButton.textContent = "Send →";

            suggestions.forEach(button => {
                button.disabled = false;
            });

            input.focus();
        }
    }

    // ============================
    // 4. FORM SUBMISSION
    // ============================

    form.addEventListener("submit", event => {

        event.preventDefault();

        askAI(input.value);
    });

    // Clear validation errors
    input.addEventListener("input", () => {

        if (!isLoading) {

            status.textContent = "";
            status.classList.remove("error");
        }

        input.removeAttribute("aria-invalid");
    });

    // ============================
    // 5. SUGGESTED QUESTIONS
    // ============================

    suggestions.forEach(button => {

        button.addEventListener("click", () => {

            askAI(button.dataset.aiQuestion);
        });
    });

    // ============================
    // 6. CLEAR CHAT
    // ============================

    clearButton.addEventListener("click", () => {

        messages.replaceChildren();

        input.value = "";

        status.textContent = "";

        status.classList.remove("error");

        input.removeAttribute("aria-invalid");

        addMessage(
            "assistant",
            "Hello! 👋 I'm Anatomy AI. Ask me anything about the amazing human body!"
        );
    });

    // ============================
    // 7. CONNECT ANATOMY SECTION
    // ============================

    const learnMore = document.getElementById(
        "organ-learn-more"
    );

    learnMore?.addEventListener("click", () => {

        const organ = document.getElementById(
            "organ-name"
        )?.textContent.trim();

        if (organ && !isLoading) {

            input.value =
                `Tell me more about the ${organ}.`;
        }
    });

    // ============================
    // 8. CONNECT FOOTER LINKS
    // ============================

    document.querySelectorAll(".ai-topic")
        .forEach(link => {

            link.addEventListener("click", () => {

                if (!isLoading) {

                    input.value =
                        `Tell me about the ${link.dataset.term}.`;
                }
            });
        });

    console.log(
        "Anatomy AI initialized successfully"
    );
}
(() => {
    "use strict";

    const form = document.getElementById("aiQuestionForm");

    if (!form || form.dataset.initialized === "true") return;

    form.dataset.initialized = "true";

    const questionInput = document.getElementById("aiQuestion");
    const insightTypeInput = document.getElementById("aiInsightType");

    const submitButton = document.getElementById("aiQuestionSubmit");
    const submitText = submitButton?.querySelector("span");

    const response = document.getElementById("aiResponse");
    const responseTitle = document.getElementById("aiResponseTitle");
    const responseQuestion = document.getElementById("aiResponseQuestion");
    const responseBody = document.getElementById("aiResponseBody");

    const closeButton = document.getElementById("aiResponseClose");

    const insightCards = document.querySelectorAll("[data-insight]");
    const suggestions = document.querySelectorAll("[data-question]");

    if (
        !questionInput ||
        !insightTypeInput ||
        !submitButton ||
        !submitText ||
        !response ||
        !responseTitle ||
        !responseBody
    ) {
        return;
    }

    const titles = {
        question: "CineVerse AI Answer",
        watch: "Should I Watch This?",
        similar: "Similar Movies for You",
        details: "Hidden Details & Easter Eggs",
        explain: "Explain the Movie"
    };

    const originalButtonText = submitText.textContent;

    function setLoading(isLoading) {
        submitButton.disabled = isLoading;

        insightCards.forEach(card => {
            card.disabled = isLoading;
            card.classList.toggle("is-loading", isLoading);
        });

        submitText.textContent = isLoading
            ? "Thinking..."
            : originalButtonText;
    }

    function showError(message) {
        response.hidden = false;
        responseBody.replaceChildren();

        const paragraph = document.createElement("p");
        paragraph.className = "text-danger";
        paragraph.textContent = message;

        responseBody.appendChild(paragraph);
    }

    function renderAnswer(answer) {
        responseBody.replaceChildren();

        const paragraphs = String(answer || "")
            .split(/\n{2,}/)
            .map(x => x.trim())
            .filter(Boolean);

        paragraphs.forEach(text => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;

            responseBody.appendChild(paragraph);
        });
    }

    function renderRecommendations(movies) {
        if (!movies?.length) return;

        const heading = document.createElement("h4");
        heading.className = "mt-4 mb-3";
        heading.textContent = "Recommended Movies";

        responseBody.appendChild(heading);

        movies.forEach(movie => {
            const link = document.createElement("a");

            link.className = "ai-mini-movie";
            link.href = movie.detailUrl || "#";

            if (movie.posterUrl &&
                /^https?:\/\//i.test(movie.posterUrl)) {

                const image = document.createElement("img");

                image.src = movie.posterUrl;
                image.alt = `${movie.movieTitle} poster`;
                image.loading = "lazy";

                image.addEventListener("error", () => image.remove());

                link.appendChild(image);
            }

            const details = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = movie.movieTitle;

            const metadata = document.createElement("small");

            const rating = Number(movie.imdbRating);

            metadata.textContent =
                `${movie.releaseYear} · ${movie.genreName} · IMDb ${Number.isFinite(rating) ? rating.toFixed(1) : "—"
                }`;

            const reason = document.createElement("p");
            reason.className = "mb-0 mt-1 small text-secondary";
            reason.textContent = movie.reason;

            details.appendChild(title);
            details.appendChild(metadata);
            details.appendChild(reason);

            link.appendChild(details);

            responseBody.appendChild(link);
        });
    }

    async function generateInsight(type, question = "") {

        if (question.length > 160) {
            showError("Your question cannot exceed 160 characters.");
            return;
        }

        if (type === "question" && question.trim().length < 3) {
            showError("Please enter a question.");
            return;
        }

        insightTypeInput.value = type;
        questionInput.value = question;

        setLoading(true);

        response.hidden = false;
        responseBody.replaceChildren();

        const loadingText = document.createElement("p");
        loadingText.className = "text-secondary";
        loadingText.textContent = "CineVerse AI is analyzing this movie...";

        responseBody.appendChild(loadingText);

        responseTitle.querySelector("span").textContent =
            titles[type] || titles.question;

        responseQuestion.hidden = !question;
        responseQuestion.textContent = question;

        response.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        try {
            const result = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            const contentType =
                result.headers.get("content-type") || "";

            if (!contentType.includes("application/json")) {
                throw new Error(
                    "The AI service returned an unexpected response."
                );
            }

            const data = await result.json();

            if (result.status === 429) {
                throw new Error(
                    "Too many requests. Please try again shortly."
                );
            }

            if (!result.ok || !data.success) {
                throw new Error(
                    data.message || "AI analysis could not be completed."
                );
            }

            renderAnswer(data.answer);
            renderRecommendations(data.recommendations);

        } catch (error) {
            showError(
                error.message ||
                "CineVerse AI is temporarily unavailable."
            );
        } finally {
            setLoading(false);
        }
    }

    // Free-form question
    form.addEventListener("submit", event => {
        event.preventDefault();

        generateInsight(
            "question",
            questionInput.value.trim()
        );
    });

    // Quick insight cards
    insightCards.forEach(card => {
        card.addEventListener("click", () => {
            const type = card.dataset.insight;

            if (!type || !titles[type]) return;

            generateInsight(type);
        });
    });

    // Suggested questions
    suggestions.forEach(button => {
        button.addEventListener("click", () => {
            const question = button.dataset.question || "";

            questionInput.value = question;
            questionInput.focus();

            generateInsight("question", question);
        });
    });

    // Close response
    closeButton?.addEventListener("click", () => {
        response.hidden = true;
        responseBody.replaceChildren();
    });

})();
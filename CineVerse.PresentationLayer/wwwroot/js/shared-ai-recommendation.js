(() => {
    "use strict";

    const form = document.getElementById("aiForm");

    if (!form || form.dataset.initialized === "true") return;

    form.dataset.initialized = "true";

    const input = document.getElementById("aiInput");
    const submitButton = document.getElementById("aiSubmit");
    const submitText = submitButton?.querySelector("span");
    const results = document.getElementById("aiResults");

    if (!input || !submitButton || !submitText || !results) return;

    const chips = document.querySelectorAll(".ai-chip");

    const originalButtonText = submitText.textContent;

    // Suggested prompts
    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            input.value = chip.dataset.prompt || "";
            input.focus();

            chips.forEach(item => item.classList.remove("is-active"));
            chip.classList.add("is-active");
        });
    });

    function showMessage(message, type = "error") {
        results.replaceChildren();
        results.classList.add("is-visible");

        const paragraph = document.createElement("p");

        paragraph.className = type === "error"
            ? "text-danger"
            : "text-secondary";

        paragraph.textContent = message;

        results.appendChild(paragraph);
    }

    function renderResults(items, prompt) {
        results.replaceChildren();
        results.classList.add("is-visible");

        const header = document.createElement("div");
        header.className = "ai-results__head";

        const description = document.createElement("p");
        description.textContent = "Recommendations for: ";

        const strong = document.createElement("strong");
        strong.textContent = prompt;

        description.appendChild(strong);
        header.appendChild(description);

        results.appendChild(header);

        if (!items || items.length === 0) {
            showMessage(
                "We couldn't find a suitable movie in our current catalog. Try another description.",
                "info"
            );
            return;
        }

        const grid = document.createElement("div");
        grid.className = "ai-results__grid";

        items.forEach(movie => {
            const link = document.createElement("a");

            link.className = "ai-result";
            link.href = movie.detailUrl || "#";

            // Poster
            if (movie.posterUrl && /^https?:\/\//i.test(movie.posterUrl)) {
                const image = document.createElement("img");

                image.src = movie.posterUrl;
                image.alt = `${movie.movieTitle} poster`;
                image.loading = "lazy";

                image.addEventListener("error", () => image.remove());

                link.appendChild(image);
            }

            const details = document.createElement("div");

            const title = document.createElement("h3");
            title.className = "ai-result__title";
            title.textContent = movie.movieTitle;

            const meta = document.createElement("div");
            meta.className = "ai-result__meta";

            const rating = Number(movie.imdbRating);

            const ratingText = Number.isFinite(rating)
                ? rating.toFixed(1)
                : "—";

            meta.textContent =
                `${movie.releaseYear} · ${movie.genreName} · IMDb ${ratingText}`;

            const reason = document.createElement("span");
            reason.className = "ai-result__match";
            reason.textContent = movie.reason;

            details.appendChild(title);
            details.appendChild(meta);
            details.appendChild(reason);

            link.appendChild(details);
            grid.appendChild(link);
        });

        results.appendChild(grid);
    }

    // Submit recommendation request
    form.addEventListener("submit", async event => {
        event.preventDefault();

        const prompt = input.value.trim();

        if (prompt.length < 3 || prompt.length > 140) {
            showMessage("Please enter a request between 3 and 140 characters.");
            return;
        }

        submitButton.disabled = true;
        submitText.textContent = "Finding movies...";

        showMessage("CineVerse AI is searching the movie catalog...", "info");

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.status === 429) {
                throw new Error(
                    "You've reached the recommendation limit. Please try again shortly."
                );
            }

            const contentType = response.headers.get("content-type") || "";

            if (!contentType.includes("application/json")) {
                throw new Error("The recommendation service returned an unexpected response.");
            }

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Recommendations could not be generated."
                );
            }

            renderResults(data.recommendations, prompt);

        } catch (error) {
            showMessage(
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            submitButton.disabled = false;
            submitText.textContent = originalButtonText;
        }
    });

})();
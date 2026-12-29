(() => {
    "use strict";

    const form = document.getElementById("reviewForm");

    if (!form) return;

    const ratingPicker = document.getElementById("reviewRatingPicker");
    const ratingInput = document.getElementById("reviewRating");
    const ratingError = document.getElementById("reviewRatingError");

    const titleInput = document.getElementById("reviewTitle");
    const titleError = document.getElementById("reviewTitleError");

    const contentInput = document.getElementById("reviewContent");
    const contentError = document.getElementById("reviewContentError");

    const charCount = document.getElementById("reviewCharCount");
    const submitButton = document.getElementById("reviewSubmitBtn");

    if (
        !ratingPicker ||
        !ratingInput ||
        !titleInput ||
        !contentInput ||
        !submitButton
    ) {
        return;
    }

    let selectedRating = 0;

    function setError(element, input, hasError) {
        if (element) {
            element.classList.toggle("is-visible", hasError);
        }

        if (input) {
            input.classList.toggle("is-invalid", hasError);
        }
    }

    function selectRating(value) {
        selectedRating = value;
        ratingInput.value = String(value);

        const buttons = ratingPicker.querySelectorAll("button[data-value]");

        buttons.forEach(button => {
            const buttonValue = Number(button.dataset.value);

            const isSelected = buttonValue === value;
            const isActive = buttonValue <= value;

            button.classList.toggle("is-selected", isSelected);
            button.classList.toggle("is-on", isActive);

            button.setAttribute("aria-checked", String(isSelected));
        });

        ratingPicker.classList.remove("is-invalid");

        if (ratingError) {
            ratingError.classList.remove("is-visible");
        }

        submitButton.disabled = false;
    }

    // Rating selection
    ratingPicker.addEventListener("click", event => {
        const button = event.target.closest("button[data-value]");

        if (!button || !ratingPicker.contains(button)) return;

        const value = Number(button.dataset.value);

        if (!Number.isInteger(value) || value < 1 || value > 10) {
            return;
        }

        selectRating(value);
    });

    // Keyboard navigation
    ratingPicker.addEventListener("keydown", event => {
        const currentButton = event.target.closest("button[data-value]");

        if (!currentButton) return;

        let value = Number(currentButton.dataset.value);

        if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            value = Math.min(10, value + 1);
        } else if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowDown"
        ) {
            value = Math.max(1, value - 1);
        } else {
            return;
        }

        event.preventDefault();

        const nextButton = ratingPicker.querySelector(
            `button[data-value="${value}"]`
        );

        if (nextButton) {
            selectRating(value);
            nextButton.focus();
        }
    });

    // Character counter
    contentInput.addEventListener("input", () => {
        const length = contentInput.value.length;

        if (charCount) {
            charCount.textContent = `${length} / 2000`;
        }

        setError(
            contentError,
            contentInput,
            contentInput.value.trim().length < 20
            && contentInput.value.length > 0
        );
    });

    titleInput.addEventListener("input", () => {
        const length = titleInput.value.trim().length;

        setError(
            titleError,
            titleInput,
            length > 0 && length < 5
        );
    });

    // Form validation
    form.addEventListener("submit", event => {
        const ratingValid =
            Number.isInteger(selectedRating) &&
            selectedRating >= 1 &&
            selectedRating <= 10;

        const titleLength = titleInput.value.trim().length;
        const contentLength = contentInput.value.trim().length;

        const titleValid =
            titleLength >= 5 && titleLength <= 100;

        const contentValid =
            contentLength >= 20 && contentLength <= 2000;

        if (!ratingValid) {
            ratingPicker.classList.add("is-invalid");
            ratingError?.classList.add("is-visible");
        }

        setError(titleError, titleInput, !titleValid);

        setError(contentError, contentInput, !contentValid);

        if (!ratingValid || !titleValid || !contentValid) {
            event.preventDefault();
        }
    });

    // Reset when the modal closes
    const modal = document.getElementById("reviewModal");

    modal?.addEventListener("hidden.bs.modal", () => {
        form.reset();

        selectedRating = 0;
        ratingInput.value = "0";

        ratingPicker.classList.remove("is-invalid");

        ratingPicker.querySelectorAll("button[data-value]").forEach(button => {
            button.classList.remove("is-selected", "is-on");
            button.setAttribute("aria-checked", "false");
        });

        ratingError?.classList.remove("is-visible");

        setError(titleError, titleInput, false);
        setError(contentError, contentInput, false);

        if (charCount) {
            charCount.textContent = "0 / 2000";
        }

        submitButton.disabled = true;
    });

    // Reveal spoiler in review cards
    document.addEventListener("click", event => {
        const revealButton = event.target.closest(
            '[data-review-action="reveal"]'
        );

        if (!revealButton) return;

        const reviewBody = revealButton.closest(".review-card__body");

        if (!reviewBody) return;

        reviewBody.classList.remove("is-spoiler");

        revealButton.closest(".reveal-spoiler")?.remove();
    });

})();
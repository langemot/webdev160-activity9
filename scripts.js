// ── Part A: Validation Functions ──────────────────────────────────────────────

function validateRequired(value) {
    return value.trim() !== "";
}

function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value.trim());
}

function validateMessageLength(value) {
    return value.trim().length >= 10;
}

// ── Part B: Real-time Validation Feedback ─────────────────────────────────────

const nameInput    = document.getElementById("name");
const emailInput   = document.getElementById("email");
const messageInput = document.getElementById("message");
const submitBtn    = document.getElementById("submitBtn");

const nameError    = document.getElementById("nameError");
const emailError   = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

function setFieldState(input, errorSpan, isValid, errorMsg) {
    if (isValid) {
        input.classList.add("valid");
        input.classList.remove("invalid");
        errorSpan.textContent = "";
    } else {
        input.classList.add("invalid");
        input.classList.remove("valid");
        errorSpan.textContent = errorMsg;
    }
}

function checkFormValidity() {
    const nameValid    = validateRequired(nameInput.value);
    const emailValid   = validateEmail(emailInput.value);
    const messageValid = validateMessageLength(messageInput.value);
    submitBtn.disabled = !(nameValid && emailValid && messageValid);
}

nameInput.addEventListener("input", function () {
    const isValid = validateRequired(nameInput.value);
    setFieldState(nameInput, nameError, isValid, "Name is required.");
    checkFormValidity();
});

emailInput.addEventListener("input", function () {
    const isValid = validateEmail(emailInput.value);
    setFieldState(emailInput, emailError, isValid, "Please enter a valid email address.");
    checkFormValidity();
});

messageInput.addEventListener("input", function () {
    const isValid = validateMessageLength(messageInput.value);
    setFieldState(messageInput, messageError, isValid, "Message must be at least 10 characters.");
    checkFormValidity();
});

// ── Part C: Form Submission ───────────────────────────────────────────────────

const contactForm = document.getElementById("contactForm");
const formStatus  = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameValid    = validateRequired(nameInput.value);
    const emailValid   = validateEmail(emailInput.value);
    const messageValid = validateMessageLength(messageInput.value);

    if (!nameValid || !emailValid || !messageValid) {
        formStatus.textContent = "Please fix the errors before submitting.";
        formStatus.style.color = "#dc3545";
        return;
    }

    const formData = {
        name:    nameInput.value.trim(),
        email:   emailInput.value.trim(),
        message: messageInput.value.trim()
    };

    console.log("Form submitted:", formData);

    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "#28a745";
    contactForm.reset();

    // Clear valid states after reset
    [nameInput, emailInput, messageInput].forEach(function(input) {
        input.classList.remove("valid", "invalid");
    });
    submitBtn.disabled = true;
});
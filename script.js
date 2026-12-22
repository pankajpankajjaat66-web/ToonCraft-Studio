
"use strict";

// ======================================
// TOONCRAFT STUDIO - AUTHENTICATION UI
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const $ = (id) => document.getElementById(id);

    // Views
    const loginView = $("login-view");
    const signupView = $("signup-view");
    const forgotView = $("forgot-view");

    // Forms
    const loginForm = $("login-form");
    const signupForm = $("signup-form");
    const forgotForm = $("forgot-form");

    // Messages
    const loginMessage = $("login-message");
    const signupMessage = $("signup-message");
    const forgotMessage = $("forgot-message");

    // Show selected screen
    function showView(view) {
        loginView.hidden = view !== "login";
        signupView.hidden = view !== "signup";
        forgotView.hidden = view !== "forgot";

        clearMessages();
    }

    function clearMessages() {
        [loginMessage, signupMessage, forgotMessage].forEach((message) => {
            if (message) {
                message.textContent = "";
                message.className = "form-message";
            }
        });
    }

    function showMessage(element, message, type = "error") {
        if (!element) return;

        element.textContent = message;
        element.className = `form-message ${type}`;
    }

    // Navigation buttons
    $("show-signup")?.addEventListener("click", () => {
        showView("signup");
    });

    $("show-login")?.addEventListener("click", () => {
        showView("login");
    });

    $("forgot-link")?.addEventListener("click", () => {
        const email = $("login-email").value.trim();
        $("forgot-email").value = email;
        showView("forgot");
    });

    $("back-to-login")?.addEventListener("click", () => {
        showView("login");
    });

    $("header-login")?.addEventListener("click", () => {
        showView("login");
    });

    // Show / Hide Password
    document.querySelectorAll(".show-password").forEach((button) => {
        button.addEventListener("click", () => {
            const input = $(button.dataset.target);

            if (!input) return;

            const isHidden = input.type === "password";
            input.type = isHidden ? "text" : "password";
            button.textContent = isHidden ? "Hide" : "Show";
        });
    });

    // SIGNUP FORM
    signupForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = $("signup-name").value.trim();
        const email = $("signup-email").value.trim();
        const password = $("signup-password").value;
        const confirmPassword = $("confirm-password").value;
        const terms = $("accept-terms").checked;

        if (!name || !email || !password || !confirmPassword) {
            return showMessage(signupMessage, "Please fill in all fields.");
        }

        if (password.length < 8) {
            return showMessage(signupMessage, "Password must contain at least 8 characters.");
        }

        if (password !== confirmPassword) {
            return showMessage(signupMessage, "Passwords do not match.");
        }

        if (!terms) {
            return showMessage(signupMessage, "Please accept the Terms and Privacy Policy.");
        }

        showMessage(
            signupMessage,
            "Your details are valid. Connect Firebase Authentication to create your account.",
            "success"
        );
    });

    // LOGIN FORM
    loginForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = $("login-email").value.trim();
        const password = $("login-password").value;

        if (!email || !password) {
            return showMessage(loginMessage, "Please enter your email and password.");
        }

        showMessage(
            loginMessage,
            "Login system is ready for Firebase connection. Authentication is not connected yet.",
            "error"
        );
    });

    // FORGOT PASSWORD FORM
    forgotForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = $("forgot-email").value.trim();

        if (!email) {
            return showMessage(forgotMessage, "Please enter your email address.");
        }

        showMessage(
            forgotMessage,
            "Password reset will work after Firebase Authentication is connected.",
            "error"
        );
    });

    // Clear messages when user edits fields
    document.querySelectorAll("input").forEach((input) => {
        input.addEventListener("input", clearMessages);
    });

    // Start on Login screen
    showView("login");

    console.log("ToonCraft Studio authentication UI loaded successfully.");

});

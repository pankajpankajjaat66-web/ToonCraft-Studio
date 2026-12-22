
"use strict";

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    sendPasswordResetEmail,
    updateProfile,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// ======================================
// FIREBASE CONFIGURATION
// ======================================

const firebaseConfig = {
    apiKey: "PASTE_YOUR_API_KEY",
    authDomain: "PASTE_YOUR_AUTH_DOMAIN",
    projectId: "PASTE_YOUR_PROJECT_ID",
    storageBucket: "PASTE_YOUR_STORAGE_BUCKET",
    messagingSenderId: "PASTE_YOUR_SENDER_ID",
    appId: "PASTE_YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// ======================================
// TOONCRAFT STUDIO AUTHENTICATION
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const loginView = $("login-view");
    const signupView = $("signup-view");
    const forgotView = $("forgot-view");

    const loginForm = $("login-form");
    const signupForm = $("signup-form");
    const forgotForm = $("forgot-form");

    const loginMessage = $("login-message");
    const signupMessage = $("signup-message");
    const forgotMessage = $("forgot-message");

    function showView(view) {
        loginView.hidden = view !== "login";
        signupView.hidden = view !== "signup";
        forgotView.hidden = view !== "forgot";
        clearMessages();
    }

    function clearMessages() {
        [loginMessage, signupMessage, forgotMessage].forEach(el => {
            if (el) {
                el.textContent = "";
                el.className = "form-message";
            }
        });
    }

    function showMessage(element, message, type = "error") {
        if (!element) return;
        element.textContent = message;
        element.className = `form-message ${type}`;
    }

    function firebaseError(error) {
        const messages = {
            "auth/email-already-in-use": "This email is already registered.",
            "auth/invalid-email": "Please enter a valid email address.",
            "auth/weak-password": "Password must contain at least 6 characters.",
            "auth/invalid-credential": "Incorrect email or password.",
            "auth/user-not-found": "No account found with this email.",
            "auth/wrong-password": "Incorrect password.",
            "auth/popup-closed-by-user": "Google sign-in was cancelled.",
            "auth/popup-blocked": "Please allow popups for this website.",
            "auth/network-request-failed": "Network error. Please try again."
        };

        return messages[error.code] || error.message;
    }

    // NAVIGATION

    $("show-signup")?.addEventListener("click", () => showView("signup"));
    $("show-login")?.addEventListener("click", () => showView("login"));
    $("back-to-login")?.addEventListener("click", () => showView("login"));

    $("forgot-link")?.addEventListener("click", () => {
        $("forgot-email").value = $("login-email").value.trim();
        showView("forgot");
    });

    $("header-login")?.addEventListener("click", () => showView("login"));

    // SHOW / HIDE PASSWORD

    document.querySelectorAll(".show-password").forEach(button => {
        button.addEventListener("click", () => {
            const input = $(button.dataset.target);
            if (!input) return;

            const hidden = input.type === "password";
            input.type = hidden ? "text" : "password";
            button.textContent = hidden ? "Hide" : "Show";
        });
    });

    // SIGNUP

    signupForm?.addEventListener("submit", async event => {
        event.preventDefault();

        const name = $("signup-name").value.trim();
        const email = $("signup-email").value.trim();
        const password = $("signup-password").value;
        const confirmPassword = $("confirm-password").value;

        if (!name || !email || !password || !confirmPassword) {
            return showMessage(signupMessage, "Please fill in all fields.");
        }

        if (password.length < 6) {
            return showMessage(signupMessage, "Password must contain at least 6 characters.");
        }

        if (password !== confirmPassword) {
            return showMessage(signupMessage, "Passwords do not match.");
        }

        if (!$("accept-terms").checked) {
            return showMessage(signupMessage, "Please accept the Terms and Privacy Policy.");
        }

        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);

            await updateProfile(result.user, {
                displayName: name
            });

            showMessage(signupMessage, "Account created successfully!", "success");

        } catch (error) {
            showMessage(signupMessage, firebaseError(error));
        }
    });

    // EMAIL LOGIN

    loginForm?.addEventListener("submit", async event => {
        event.preventDefault();

        const email = $("login-email").value.trim();
        const password = $("login-password").value;

        if (!email || !password) {
            return showMessage(loginMessage, "Please enter email and password.");
        }

        try {
            await signInWithEmailAndPassword(auth, email, password);
            showMessage(loginMessage, "Login successful!", "success");

        } catch (error) {
            showMessage(loginMessage, firebaseError(error));
        }
    });

    // GOOGLE LOGIN

    $("google-login")?.addEventListener("click", async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            showMessage(loginMessage, "Google login successful!", "success");
        } catch (error) {
            showMessage(loginMessage, firebaseError(error));
        }
    });

    // FORGOT PASSWORD

    forgotForm?.addEventListener("submit", async event => {
        event.preventDefault();

        const email = $("forgot-email").value.trim();

        if (!email) {
            return showMessage(forgotMessage, "Please enter your email.");
        }

        try {
            await sendPasswordResetEmail(auth, email);
            showMessage(forgotMessage, "Password reset link sent to your email.", "success");
        } catch (error) {
            showMessage(forgotMessage, firebaseError(error));
        }
    });

    // LOGOUT

    $("logout-button")?.addEventListener("click", async () => {
        try {
            await signOut(auth);
            showView("login");
        } catch (error) {
            console.error(error);
        }
    });

    // AUTH SESSION

    onAuthStateChanged(auth, user => {
        if (user) {
            console.log("Logged in:", user.displayName, user.email);

            const nameElement = $("user-name");
            if (nameElement) {
                nameElement.textContent = user.displayName || user.email;
            }
        } else {
            console.log("No user logged in.");
        }
    });

    document.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", clearMessages);
    });

    showView("login");

    console.log("ToonCraft Studio Firebase Authentication Ready.");

});

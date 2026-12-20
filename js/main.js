/**
 * Lumen Works: main.js
 * Vanilla ES6+, no dependencies. Loaded with `defer` on every page.
 *
 * Sections
 *   1. Progressive-enhancement flag
 *   2. Mobile navigation (hamburger menu)
 *   3. Active link fallback
 *   4. Footer year
 *   5. Contact form validation (only runs on contact.html)
 */
(() => {
    "use strict"; // catches silent mistakes such as undeclared variables

    /* ---------- 1. Progressive-enhancement flag ----------
        The inline script in <head> already does this before first paint.
        This line is a harmless fallback if a page forgets that script. */
    document.documentElement.classList.add("js");

    /* ---------- 2. Mobile navigation ---------- */
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-nav");

    // Guard: only wire up the menu if both elements exist
    if (toggle && nav) {
        /**
         * Open or close the menu.
         * aria-expanded is the single source of truth: CSS animates the icon
         * from it, and screen readers announce "expanded / collapsed" from it.
         * @param {boolean} open        desired state
         * @param {boolean} returnFocus move focus back to the button (used on Escape)
         */
        const setMenu = (open, returnFocus = false) => {
            toggle.setAttribute("aria-expanded", String(open));
            nav.classList.toggle("is-open", open);
            if (!open && returnFocus) toggle.focus();
        };

        // Button click: flip the current state
        toggle.addEventListener("click", () =>
            setMenu(toggle.getAttribute("aria-expanded") !== "true"),
        );

        // Escape closes the menu and returns focus, so keyboard users aren't lost
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && nav.classList.contains("is-open")) {
                setMenu(false, true);
            }
        });

        // Clicking anywhere outside the menu and button closes it
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                setMenu(false);
            }
        });

        // If the user resizes to desktop, close the menu (desktop nav is always visible)
        window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => {
            if (e.matches) setMenu(false);
        });
    }

    /* ---------- 3. Active link fallback ---------- */
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav a").forEach((a) => {
        if (a.getAttribute("href") === current) {
            a.setAttribute("aria-current", "page");
        }
    });

    /* ---------- 4. Footer year ---------- */
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- 5. Contact form validation ---------- */
    const form = document.getElementById("contact-form");
    if (!form) return; // not the contact page, so nothing more to do

    const status = document.getElementById("form-status");

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const validators = {
        name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
        email: (v) => {
            if (!v.trim()) return "Email address is required.";
            return EMAIL_RE.test(v.trim())
                ? ""
                : "Enter a valid email, like name@example.com.";
        },
        message: (v) =>
            v.trim().length < 10 ? "Please write at least 10 characters." : "",
    };

    /**
     * Validate one field: show or clear its inline message, and set aria-invalid
     * @param {HTMLInputElement|HTMLTextAreaElement} input
     * @returns {boolean} true if valid
     */
    const validateField = (input) => {
        const check = validators[input.name];
        if (!check) return true;
        const msg = check(input.value);
        // Each input has a matching <p id="{input.id}-error"> linked by aria-describedby
        document.getElementById(`${input.id}-error`).textContent = msg;
        input.setAttribute("aria-invalid", String(Boolean(msg)));
        return !msg;
    };

    // Collect the actual DOM elements for every validated field
    const fields = Object.keys(validators).map((n) => form.elements[n]);

    fields.forEach((input) => {
        input.addEventListener("blur", () => validateField(input));
        input.addEventListener("input", () => {
            if (input.getAttribute("aria-invalid") === "true") validateField(input);
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // no backend
        status.textContent = "";
        status.className = "status"; // reset any previous success/error style

        // Validate every field (not just the first failure) so all errors show at once
        const invalid = fields.filter((f) => !validateField(f));

        if (invalid.length) {
            invalid[0].focus(); // send keyboard and screen-reader users to the first problem
            status.classList.add("is-error");
            status.textContent = `Please fix ${invalid.length} highlighted field${invalid.length > 1 ? "s" : ""}.`;
            return;
        }

        // All fields are valid, so pretend to send the message and show a success message
        form.reset();
        // reset() doesn't clear aria-invalid, so clear it for a clean form
        fields.forEach((f) => f.removeAttribute("aria-invalid"));
        status.classList.add("is-success");
        status.textContent =
            "Thank you! Your message has been received. We will reply within one business day.";
        status.focus(); // role="status" announces it; focus guides keyboard users to it
    });
})();

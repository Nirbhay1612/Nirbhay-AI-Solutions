
/* =========================================
   NIRBHAY AI SOLUTIONS
   Website interactions + EmailJS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // 1. Dynamic copyright year
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // 2. Navbar scroll effect
    const navbar = document.querySelector(".navbar");

    const updateNavbar = () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 20);
        }
    };

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    // 3. EmailJS enquiry form
    const inquiryForm = document.getElementById("inquiryForm");
    const formStatus = document.getElementById("formStatus");

    if (!inquiryForm) return;

    const submitButton = inquiryForm.querySelector(
        'button[type="submit"]'
    );

    // Your EmailJS credentials
    const SERVICE_ID = "service_upm8f0i";
    const TEMPLATE_ID = "template_uv91lq2";
    const PUBLIC_KEY = "dULoAlFcMXCAWiJca";

    // Check EmailJS library
    if (typeof emailjs === "undefined") {
        if (formStatus) {
            formStatus.textContent =
                "Email service is unavailable. Please try again later.";
        }
        console.error("EmailJS library not loaded.");
        return;
    }

    emailjs.init({
        publicKey: PUBLIC_KEY
    });

    inquiryForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!inquiryForm.reportValidity()) return;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        if (formStatus) {
            formStatus.textContent = "Sending your enquiry...";
            formStatus.style.color = "#a78bfa";
        }

        try {
            await emailjs.sendForm(
                SERVICE_ID,
                TEMPLATE_ID,
                inquiryForm
            );

            if (formStatus) {
                formStatus.textContent =
                    "Thank you! Your enquiry has been sent successfully.";
                formStatus.style.color = "#66e6ad";
            }

            inquiryForm.reset();

        } catch (error) {
            console.error("Email sending failed:", error);

            if (formStatus) {
                formStatus.textContent =
                    "Unable to send your enquiry. Please try again.";
                formStatus.style.color = "#ff7777";
            }

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Enquiry ↗";
            }
        }
    });
});

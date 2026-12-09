/* Nirbhay AI Services — small progressive-enhancement script */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const navbar = document.querySelector(".navbar");
  const updateNavbar = () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  const form = document.getElementById("inquiryForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = `Project Inquiry — ${data.get("projectType")}`;
    const body = [
      `Name: ${data.get("clientName")}`,
      `Email: ${data.get("clientEmail")}`,
      `Service: ${data.get("projectType")}`,
      `Estimated Budget: ${data.get("projectBudget")}`,
      `Opportunity Type: ${data.get("workType")}`,
      "",
      "Project Details:",
      data.get("projectDetails")
    ].join("\n");

    const mailto = `mailto:nirbhaytembhurne01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (status) status.textContent = "Opening your email app with the inquiry draft…";
    window.location.href = mailto;
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const inquiryForm = document.getElementById("inquiryForm");
    const formStatus = document.getElementById("formStatus");

    if (!inquiryForm) return;

    const submitButton = inquiryForm.querySelector(
        'button[type="submit"]'
    );

    // Replace these with your actual EmailJS IDs
    const SERVICE_ID = "service_upm8f0i";
    const TEMPLATE_ID = "template_uv91lq2";
    const PUBLIC_KEY = "dULoAlFcMXCAWiJca";

    emailjs.init({
        publicKey: PUBLIC_KEY
    });

    inquiryForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!inquiryForm.checkValidity()) {
            inquiryForm.reportValidity();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "Sending your enquiry...";
        formStatus.style.color = "#a78bfa";

        try {
            await emailjs.sendForm(
                SERVICE_ID,
                TEMPLATE_ID,
                inquiryForm
            );

            formStatus.textContent =
                "Thank you! Your enquiry has been sent successfully.";

            formStatus.style.color = "#66e6ad";

            inquiryForm.reset();

        } catch (error) {
            console.error("Email sending failed:", error);

            formStatus.textContent =
                "Sorry, your enquiry could not be sent. Please try again.";

            formStatus.style.color = "#ff7777";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Enquiry ↗";
        }
    });
});


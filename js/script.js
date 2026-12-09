const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form && status) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (typeof grecaptcha !== "undefined") {
      const captchaResponse = grecaptcha.getResponse();
      if (!captchaResponse) {
        status.textContent = "Please complete the CAPTCHA before sending your inquiry.";
        status.className = "error";
        return;
      }
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    status.textContent = "";
    status.className = "";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form)
      });

      if (!response.ok) throw new Error("Submission failed");

      status.textContent = "Your inquiry was sent successfully.";
      status.className = "success";
      form.reset();
      if (typeof grecaptcha !== "undefined") grecaptcha.reset();
    } catch (error) {
      status.textContent = "The inquiry could not be sent. Please try again or verify the form setup.";
      status.className = "error";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send inquiry";
    }
  });
}
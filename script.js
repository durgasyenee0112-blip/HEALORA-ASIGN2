document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  // HEALTHY HABITS CHECKLIST
  const checklist = document.getElementById("wellbeing-checklist");
  const progress = document.getElementById("progress-text");

  if (checklist && progress) {

    const checkboxes = checklist.querySelectorAll(
      'input[type="checkbox"]'
    );

    function updateProgress() {

      let completed = 0;

      checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
          completed++;
        }
      });

      progress.innerHTML =
        completed + " of " + checkboxes.length +
        " healthy habits completed today.";

    }

    checkboxes.forEach(function (checkbox) {
      checkbox.addEventListener("change", updateProgress);
    });

    updateProgress();
  }

  // CONTACT FORM
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const status = document.getElementById("form-status");

      if (!name || !email || !message) {
        status.textContent = "Please complete all fields.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        return;
      }

      status.textContent =
        "Thank you! Your message has been checked successfully.";

      contactForm.reset();
    });
  }

});
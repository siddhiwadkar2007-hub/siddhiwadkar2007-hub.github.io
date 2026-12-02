/* ==========================================================================
   Siddhi Wadkar — Portfolio Interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  /* 1. Mobile Navigation Toggle */
  function closeMenu() {
    if (!primaryNav || !navToggle) return;
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        closeCertificateModal();
      }
    });
  }

  /* 2. Sticky Header Shadow & Active Nav Highlight on Scroll */
  function updateActiveNav() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 120;
    let currentSectionId = sections[0]?.id || "home";

    for (const section of sections) {
      if (section.offsetTop <= scrollPosition) {
        currentSectionId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* 3. Subtle Scroll Reveal Animation */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. Copy Email Button */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "siddhiwadkar2007@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
      } catch {
        copyEmailBtn.textContent = "siddhiwadkar2007@gmail.com";
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });
  }

  /* 5. Certificate Modal Viewer */
  const modal = document.getElementById("certificate-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const openCertBtn = document.getElementById("open-certificate-btn");
  const certThumbnailBtn = document.getElementById("certificate-thumbnail-btn");
  const certImage = document.getElementById("certificate-image");
  const modalCertImg = document.getElementById("modal-certificate-img");

  function openCertificateModal() {
    if (!modal) return;
    if (certImage && modalCertImg) {
      modalCertImg.src = certImage.src;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeCertificateModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openCertBtn?.addEventListener("click", openCertificateModal);
  certThumbnailBtn?.addEventListener("click", openCertificateModal);
  modalBackdrop?.addEventListener("click", closeCertificateModal);
  modalCloseBtn?.addEventListener("click", closeCertificateModal);

  /* 6. Static-Friendly Email Composer */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const senderName = document.getElementById("sender-name")?.value.trim() || "";
      const subject = document.getElementById("email-subject")?.value.trim() || "";
      const message = document.getElementById("email-message")?.value.trim() || "";

      if (!senderName || !subject || !message) {
        formFeedback.textContent = "Please fill in your name, subject, and message.";
        formFeedback.classList.add("error");
        return;
      }

      formFeedback.classList.remove("error");
      formFeedback.textContent = "Opening your email application...";

      const body = `Hello Siddhi,\n\n${message}\n\nBest regards,\n${senderName}`;
      const mailtoUrl =
        `mailto:siddhiwadkar2007@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
    });
  }
});

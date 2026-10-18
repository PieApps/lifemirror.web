/**
 * LifeMirror Landing Page Scripts
 * Handles modal video interactions, mobile drawer navigation, and accessible UI controls.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Navigation Drawer ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburgerIcon = document.getElementById("hamburger-icon");
  const closeIcon = document.getElementById("close-icon");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuBtn && mobileMenu) {
    const toggleMobileMenu = (forceClose = false) => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      const shouldOpen = forceClose ? false : !isExpanded;

      mobileMenuBtn.setAttribute("aria-expanded", String(shouldOpen));
      if (shouldOpen) {
        mobileMenu.classList.remove("hidden");
        hamburgerIcon?.classList.add("hidden");
        closeIcon?.classList.remove("hidden");
      } else {
        mobileMenu.classList.add("hidden");
        hamburgerIcon?.classList.remove("hidden");
        closeIcon?.classList.add("hidden");
      }
    };

    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    // Close when clicking a nav link
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(true));
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        toggleMobileMenu(true);
      }
    });

    // Close on Escape
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenuBtn.getAttribute("aria-expanded") === "true") {
        toggleMobileMenu(true);
        mobileMenuBtn.focus();
      }
    });
  }

  // --- Demo Video Modal Interaction ---
  const videoModal = document.getElementById("demo-video-modal");
  const videoTrigger = document.getElementById("demo-video-trigger");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const videoIframe = document.getElementById("demo-video-iframe");
  const videoLoader = document.getElementById("video-loader");
  const modalContainer = document.getElementById("modal-container");

  const videoUrl = "https://www.youtube.com/embed/1Gnin-DEIg0?autoplay=1&mute=0&rel=0&modestbranding=1";

  if (videoModal && videoTrigger && closeModalBtn && videoIframe && videoLoader && modalContainer) {
    // Open modal
    const openModal = () => {
      videoLoader.style.opacity = "1";
      videoLoader.classList.remove("pointer-events-none");
      videoIframe.src = videoUrl;
      videoModal.classList.remove("opacity-0", "pointer-events-none");
      videoModal.classList.add("opacity-100", "pointer-events-auto");
      modalContainer.classList.remove("scale-95", "translate-y-4");
      modalContainer.classList.add("scale-100", "translate-y-0");
      document.body.style.overflow = "hidden";
      closeModalBtn.focus();
    };

    videoTrigger.addEventListener("click", openModal);

    // Keyboard trigger (Enter or Space)
    videoTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal();
      }
    });

    // Hide loader once the iframe finishes loading
    videoIframe.addEventListener("load", () => {
      videoLoader.style.opacity = "0";
      videoLoader.classList.add("pointer-events-none");
    });

    // Close modal function
    const closeModal = () => {
      videoModal.classList.remove("opacity-100", "pointer-events-auto");
      videoModal.classList.add("opacity-0", "pointer-events-none");
      modalContainer.classList.remove("scale-100", "translate-y-0");
      modalContainer.classList.add("scale-95", "translate-y-4");
      videoIframe.src = "";
      document.body.style.overflow = "";
      videoTrigger.focus();
    };

    closeModalBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeModal();
    });

    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !videoModal.classList.contains("pointer-events-none")) {
        closeModal();
      }
    });
  }
});


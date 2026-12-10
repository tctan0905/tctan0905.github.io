(() => {
  "use strict";

  // Mobile navigation menu toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    const closeNav = () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // Highlight active navigation section on scroll
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", isMatch);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Click-to-load YouTube video facades
  document.querySelectorAll(".video-facade").forEach((button) => {
    button.addEventListener("click", () => {
      const videoId = button.dataset.videoId;
      const title = button.dataset.videoTitle || "Gameplay Video";
      const container = button.parentElement;
      if (!videoId || !container) return;

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";

      container.replaceChildren(iframe);
    });
  });

  // Dragon Tiger gallery expand/collapse toggle
  const toggleGalleryBtn = document.getElementById("toggleGalleryBtn");
  const extraGallery = document.getElementById("dragonTigerExtraGallery");

  if (toggleGalleryBtn && extraGallery) {
    const totalCount = document.querySelectorAll(".gallery-thumb").length;
    toggleGalleryBtn.addEventListener("click", () => {
      const isHidden = extraGallery.hasAttribute("hidden");
      if (isHidden) {
        extraGallery.removeAttribute("hidden");
        toggleGalleryBtn.setAttribute("aria-expanded", "true");
        toggleGalleryBtn.textContent = "Show fewer screenshots";
      } else {
        extraGallery.setAttribute("hidden", "");
        toggleGalleryBtn.setAttribute("aria-expanded", "false");
        toggleGalleryBtn.textContent = `View all ${totalCount} screenshots`;
      }
    });
  }

  // Accessible Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const galleryButtons = Array.from(document.querySelectorAll(".gallery-thumb"));

  let currentIndex = 0;
  let lastFocusedEl = null;

  const renderSlide = (index) => {
    if (galleryButtons.length === 0 || !lightboxImg) return;
    currentIndex = (index + galleryButtons.length) % galleryButtons.length;
    const item = galleryButtons[currentIndex];
    const src = item.dataset.full || item.querySelector("img")?.getAttribute("src") || "";
    const alt = item.dataset.caption || item.querySelector("img")?.getAttribute("alt") || "";

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    if (lightboxCaption) lightboxCaption.textContent = alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${galleryButtons.length}`;
    }
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    lastFocusedEl = trigger || document.activeElement;
    renderSlide(index);
    lightbox.removeAttribute("hidden");
    document.body.classList.add("modal-open");
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hasAttribute("hidden")) return;
    lightbox.setAttribute("hidden", "");
    document.body.classList.remove("modal-open");
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  galleryButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => openLightbox(index, btn));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hasAttribute("hidden")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
    if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
  });

  // Copy email helper in Contact section
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  if (copyEmailBtn && navigator.clipboard) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) copyFeedback.textContent = "Email copied to clipboard.";
        setTimeout(() => {
          if (copyFeedback) copyFeedback.textContent = "";
        }, 3000);
      } catch {
        if (copyFeedback) copyFeedback.textContent = "Use the email link above to contact.";
      }
    });
  }
})();

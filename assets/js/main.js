/* ==========================================================================
   HAKIMI DAWAKHANA - PRODUCTION INTERACTIVE SCRIPTS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileNav();
  initHeroSlider();
  initTestimonialCarousel();
  initServiceFilters();
  initContactForm();
  initScrollTopButton();
  initScrollReveal();
});

/* STICKY HEADER SHADOW & SCROLL PROGRESS */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progressBar);

  const onScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* MOBILE NAVIGATION DRAWER */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* HERO 5-IMAGE FULL-WIDTH SLIDER WITH SWIPE & COUNTER */
function initHeroSlider() {
  const heroSlider = document.getElementById("heroSlider");
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dotsContainer = document.getElementById("sliderDots");
  const counterEl = document.getElementById("heroSlideCounter");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;
  const dots = [];

  if (dotsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Show slide ${idx + 1} of ${slides.length}`);
      dot.addEventListener("click", () => {
        goToSlide(idx);
        restartTimer();
      });
      dotsContainer.appendChild(dot);
      dots.push(dot);
    });
  }

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
  }

  function startTimer() {
    if (slides.length <= 1) return;
    autoTimer = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4500);
  }

  function stopTimer() {
    if (autoTimer !== null) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartTimer() {
    stopTimer();
    startTimer();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
      restartTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
      restartTimer();
    });
  }

  if (heroSlider) {
    heroSlider.addEventListener("mouseenter", stopTimer);
    heroSlider.addEventListener("mouseleave", startTimer);

    let touchStartX = 0;
    heroSlider.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    heroSlider.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const deltaX = touchEndX - touchStartX;
        if (Math.abs(deltaX) > 40) {
          goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
          restartTimer();
        }
      },
      { passive: true }
    );
  }

  goToSlide(0);
  startTimer();
}

/* TESTIMONIALS CAROUSEL */
function initTestimonialCarousel() {
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));

  if (!track) return;

  const cards = Array.from(track.querySelectorAll(".testimonial-card"));
  if (cards.length === 0) return;

  let activeIndex = 0;

  function updateDots(index) {
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function scrollToCard(index) {
    activeIndex = (index + cards.length) % cards.length;
    const targetCard = cards[activeIndex];
    const leftOffset =
      targetCard.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft;

    track.scrollTo({ left: leftOffset, behavior: "smooth" });
    updateDots(activeIndex);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => scrollToCard(activeIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => scrollToCard(activeIndex + 1));
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => scrollToCard(idx));
  });

  let scrollTicking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        const trackLeft = track.getBoundingClientRect().left;
        let closest = 0;
        let minDistance = Infinity;

        cards.forEach((card, idx) => {
          const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
          if (dist < minDistance) {
            minDistance = dist;
            closest = idx;
          }
        });

        activeIndex = closest;
        updateDots(activeIndex);
        scrollTicking = false;
      });
    },
    { passive: true }
  );
}

/* SERVICES CATEGORY FILTERING */
function initServiceFilters() {
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const cards = Array.from(document.querySelectorAll("[data-service-category]"));

  if (tabs.length === 0 || cards.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.filter || "all";

      tabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("active", selected);
        t.setAttribute("aria-selected", String(selected));
      });

      cards.forEach((card) => {
        const cardCategories = (card.dataset.serviceCategory || "").split(/\s+/);
        const matches = category === "all" || cardCategories.includes(category);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/* CONFIDENTIAL ENQUIRY FORM (STATIC FRONTEND HANDLER) */
function initContactForm() {
  const form = document.getElementById("enquiryForm");
  const statusBox = document.getElementById("formStatus");
  if (!form || !statusBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = form.querySelector("#fullName");
    const phoneInput = form.querySelector("#phone");
    const serviceInput = form.querySelector("#serviceType");
    const modeInput = form.querySelector("#consultMode");
    const messageInput = form.querySelector("#message");

    const name = (nameInput?.value || "").trim();
    const phone = (phoneInput?.value || "").trim();
    const service = (serviceInput?.value || "").trim();
    const mode = (modeInput?.value || "").trim();
    const message = (messageInput?.value || "").trim();

    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      statusBox.className = "form-status error";
      statusBox.textContent =
        "Please enter your name and a valid 10-digit phone number so our team can reach you confidentially.";
      return;
    }

    const summary = [
      "Hello Hakimi Dawakhana, I would like to book a confidential consultation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      service ? `Service: ${service}` : null,
      mode ? `Mode: ${mode}` : null,
      message ? `Notes: ${message}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    statusBox.className = "form-status success";
    statusBox.innerHTML = `
      Thank you, <strong>${escapeHtml(name)}</strong>. Your consultation request is prepared.
      For immediate priority scheduling, please call <a href="tel:+917411808236" style="text-decoration:underline;font-weight:700;">07411808236</a>
      or tap to send directly on <a href="https://wa.me/917411808236?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">WhatsApp</a>.
    `;

    form.reset();
  });
}

/* RIGHT-SIDE SCROLL TO TOP BUTTON */
function initScrollTopButton() {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (!scrollBtn) return;

  const toggleVisibility = () => {
    scrollBtn.classList.toggle("visible", window.scrollY > 320);
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* SCROLL REVEAL ENTRANCE ANIMATIONS */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

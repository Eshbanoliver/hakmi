
/* HAKIMI DAWAKHANA JAVASCRIPT */


/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("show");

        menuToggle.textContent =
            navMenu.classList.contains("show") ? "✕" : "☰";

    });

}


/* IMAGE SLIDER */

const slides = document.querySelectorAll(".hero-slide");

const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");

const dotsContainer = document.getElementById("sliderDots");

let currentSlide = 0;
let sliderTimer = null;

const dots = [];


/* CREATE DOTS */

if (slides.length > 0 && dotsContainer) {

    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.classList.add("slider-dot");

        dot.setAttribute("aria-label", "Slide " + (index + 1));

        dot.addEventListener("click", function() {

            showSlide(index);
            resetSlider();

        });

        dotsContainer.appendChild(dot);

        dots.push(dot);

    });

}


/* SHOW SLIDE */

function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle("active", i === currentSlide);

    });

    dots.forEach((dot, i) => {

        dot.classList.toggle("active", i === currentSlide);

    });

}


/* AUTO SLIDER */

function startSlider() {

    if (slides.length > 1) {

        sliderTimer = setInterval(function() {

            showSlide(currentSlide + 1);

        }, 3500);

    }

}


/* RESET TIMER */

function resetSlider() {

    clearInterval(sliderTimer);

    startSlider();

}


/* NEXT BUTTON */

if (nextBtn) {

    nextBtn.addEventListener("click", function() {

        showSlide(currentSlide + 1);

        resetSlider();

    });

}


/* PREVIOUS BUTTON */

if (prevBtn) {

    prevBtn.addEventListener("click", function() {

        showSlide(currentSlide - 1);

        resetSlider();

    });

}


/* START */

if (slides.length > 0) {

    showSlide(0);

    startSlider();

}


/* MOBILE MENU CLOSE */

document.querySelectorAll("#navMenu a").forEach(function(link) {

    link.addEventListener("click", function() {

        if (navMenu) {
            navMenu.classList.remove("show");
        }

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });

});


/* FAQ ACCORDION */

document.querySelectorAll(".faq-question").forEach(function(question) {

    question.addEventListener("click", function() {

        const currentItem = this.parentElement;

        const wasOpen = currentItem.classList.contains("open");

        document.querySelectorAll(".faq-item").forEach(function(item) {

            item.classList.remove("open");

        });

        if (!wasOpen) {

            currentItem.classList.add("open");

        }

    });

});


/* TESTIMONIAL SLIDER */

const testimonialTrack = document.getElementById("testimonialTrack");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");
const testimonialDots = document.querySelectorAll(".testimonial-dot");

if (testimonialTrack && prevTestimonial && nextTestimonial) {

    const testimonialCards =
        testimonialTrack.querySelectorAll(".testimonial-card");

    let testimonialIndex = 0;

    function showTestimonial(index) {

        if (testimonialCards.length === 0) return;

        testimonialIndex =
            (index + testimonialCards.length) % testimonialCards.length;

        const card = testimonialCards[testimonialIndex];

        const position =
            card.getBoundingClientRect().left -
            testimonialTrack.getBoundingClientRect().left +
            testimonialTrack.scrollLeft;

        testimonialTrack.scrollTo({
            left: position,
            behavior: "smooth"
        });

        updateTestimonialDots();
    }

    function updateTestimonialDots() {

        testimonialDots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === testimonialIndex
            );
        });
    }

    nextTestimonial.addEventListener("click", function () {
        showTestimonial(testimonialIndex + 1);
    });

    prevTestimonial.addEventListener("click", function () {
        showTestimonial(testimonialIndex - 1);
    });

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            showTestimonial(index);
        });
    });

    testimonialTrack.addEventListener("scroll", function () {

        let closestIndex = 0;
        let smallestDistance = Infinity;

        testimonialCards.forEach((card, index) => {

            const distance = Math.abs(
                card.getBoundingClientRect().left -
                testimonialTrack.getBoundingClientRect().left
            );

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        testimonialIndex = closestIndex;
        updateTestimonialDots();
    });

    showTestimonial(0);
}

/* SERVICES SLIDER */

const serviceTrack = document.getElementById("serviceTrack");
const prevService = document.getElementById("prevService");
const nextService = document.getElementById("nextService");
const serviceDots = document.querySelectorAll(".service-dot");

if (serviceTrack && prevService && nextService) {

    const serviceCards = serviceTrack.querySelectorAll(".service-card");

    function updateServiceDots() {
        let index = Math.round(
            serviceTrack.scrollLeft / serviceTrack.clientWidth
        );

        serviceDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });
    }

    nextService.addEventListener("click", () => {
        serviceTrack.scrollBy({
            left: serviceTrack.clientWidth,
            behavior: "smooth"
        });
    });

    prevService.addEventListener("click", () => {
        serviceTrack.scrollBy({
            left: -serviceTrack.clientWidth,
            behavior: "smooth"
        });
    });

    serviceTrack.addEventListener("scroll", updateServiceDots);

    serviceDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            serviceTrack.scrollTo({
                left: serviceCards[index].offsetLeft -
                      serviceTrack.offsetLeft,
                behavior: "smooth"
            });
        });
    });
}

/* WORKING SERVICES SLIDER */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("serviceTrack");
    const prev = document.getElementById("prevService");
    const next = document.getElementById("nextService");
    const dots = document.querySelectorAll(".service-dot");

    if (!track || !prev || !next) return;

    const cards = track.querySelectorAll(".service-card");

    let currentSlide = 0;

    function goToSlide(index) {

        currentSlide = Math.max(0, Math.min(index, cards.length - 1));

        const cardPosition =
            cards[currentSlide].getBoundingClientRect().left -
            track.getBoundingClientRect().left +
            track.scrollLeft;

        track.scrollTo({
            left: cardPosition,
            behavior: "smooth"
        });

        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentSlide);
        });
    }

    next.addEventListener("click", function () {
        goToSlide(currentSlide + 1);
    });

    prev.addEventListener("click", function () {
        goToSlide(currentSlide - 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            goToSlide(index);
        });
    });

    track.addEventListener("scroll", function () {
        let closestIndex = 0;
        let smallestDistance = Infinity;

        cards.forEach((card, index) => {
            const distance = Math.abs(
                card.getBoundingClientRect().left -
                track.getBoundingClientRect().left
            );

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        currentSlide = closestIndex;
        updateDots();
    });

});


/* WHY CHOOSE US WORKING SLIDER */

const whyTrack = document.getElementById("whyTrack");
const whyPrev = document.getElementById("prevWhy");
const whyNext = document.getElementById("nextWhy");
const whyDots = document.querySelectorAll(".why-dot");

if (whyTrack && whyPrev && whyNext) {

    const whyCards = whyTrack.querySelectorAll(".why-card");

    let whyIndex = 0;

    function showWhySlide(index) {

        whyIndex = Math.max(0, Math.min(index, whyCards.length - 1));

        const card = whyCards[whyIndex];

        const position =
            card.getBoundingClientRect().left -
            whyTrack.getBoundingClientRect().left +
            whyTrack.scrollLeft;

        whyTrack.scrollTo({
            left: position,
            behavior: "smooth"
        });

        updateWhyDots();
    }

    function updateWhyDots() {

        whyDots.forEach((dot, index) => {
            dot.classList.toggle("active", index === whyIndex);
        });

    }

    whyNext.addEventListener("click", function () {
        showWhySlide(whyIndex + 1);
    });

    whyPrev.addEventListener("click", function () {
        showWhySlide(whyIndex - 1);
    });

    whyDots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            showWhySlide(index);
        });
    });

    whyTrack.addEventListener("scroll", function () {

        let closestIndex = 0;
        let minDistance = Infinity;

        whyCards.forEach((card, index) => {

            const distance = Math.abs(
                card.getBoundingClientRect().left -
                whyTrack.getBoundingClientRect().left
            );

            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = index;
            }

        });

        whyIndex = closestIndex;
        updateWhyDots();

    });

}


const hamburgerBtn = document.querySelector("#hamburgerBtn");
const drawerCloseBtn = document.querySelector("#drawerCloseBtn");
const drawerOverlay = document.querySelector("#drawerOverlay");
const mobileDrawer = document.querySelector("#mobileDrawer");
const drawerMenuLinks = document.querySelectorAll(".drawer-menu a");

function openDrawer() {
    drawerOverlay.classList.add("is-open");
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
}

function closeDrawer() {
    drawerOverlay.classList.remove("is-open");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
}

if (hamburgerBtn && drawerCloseBtn && drawerOverlay && mobileDrawer) {
    hamburgerBtn.addEventListener("click", openDrawer);
    drawerCloseBtn.addEventListener("click", closeDrawer);
    drawerOverlay.addEventListener("click", closeDrawer);

    drawerMenuLinks.forEach((link) => {
        link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDrawer();
        }
    });
}

if (typeof Swiper !== "undefined") {
    new Swiper(".swiper", {
        loop: true,
        speed: 700,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        }
    });
}

(() => {
    const root = document.querySelector(".hero-slider");
    if (!root) {
        return;
    }

    const slides = [...root.querySelectorAll(".hero-slide")];
    const dots = [...root.querySelectorAll(".slider-dot")];
    const prevBtn = root.querySelector(".slider-arrow-prev");
    const nextBtn = root.querySelector(".slider-arrow-next");

    if (!slides.length) {
        return;
    }

    let index = slides.findIndex((slide) => slide.classList.contains("is-active"));
    if (index < 0) {
        index = 0;
    }

    function go(nextIndex) {
        const n = (nextIndex + slides.length) % slides.length;
        index = n;
        slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    }

    prevBtn?.addEventListener("click", () => go(index - 1));
    nextBtn?.addEventListener("click", () => go(index + 1));

    dots.forEach((dot, i) =>
        dot.addEventListener("click", () => {
            go(i);
        })
    );

    let autoplayTimer = window.setInterval(() => go(index + 1), 4500);

    root.addEventListener("mouseenter", () => {
        window.clearInterval(autoplayTimer);
    });

    root.addEventListener("mouseleave", () => {
        autoplayTimer = window.setInterval(() => go(index + 1), 4500);
    });
})();

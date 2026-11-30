// ==========================================
// FARM AND FUN
// Main JavaScript
// ==========================================


// ------------------------------------------
// HELPERS
// ------------------------------------------

const createIcons = () => {
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
};


// ------------------------------------------
// INITIALISE ICONS
// ------------------------------------------

createIcons();


// ------------------------------------------
// AOS ANIMATIONS
// ------------------------------------------

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800,
        once: true,
        offset: 80,
        easing: "ease-out",
        disable: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    });
}


// ------------------------------------------
// THEME MANAGEMENT
// ------------------------------------------

const themeToggle = document.getElementById("themeToggle");

const THEME_STORAGE_KEY = "agriculture-theme";

const applyTheme = (theme) => {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark", isDark);

    if (themeToggle) {

        themeToggle.innerHTML = `
            <i data-lucide="${isDark ? "sun" : "moon"}"
               aria-hidden="true"></i>
        `;

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );

        createIcons();
    }

    localStorage.setItem(THEME_STORAGE_KEY, theme);
};


// Restore saved theme

const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

if (savedTheme === "dark" || savedTheme === "light") {

    applyTheme(savedTheme);

} else {

    // Respect the operating system preference on first visit

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    applyTheme(prefersDark ? "dark" : "light");
}


// Theme toggle event

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const isDark = document.body.classList.contains("dark");

        applyTheme(isDark ? "light" : "dark");

    });

}


// ------------------------------------------
// MOBILE NAVIGATION
// ------------------------------------------

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


const closeMobileMenu = () => {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.innerHTML = `
        <i data-lucide="menu" aria-hidden="true"></i>
    `;

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");

    createIcons();
};


const openMobileMenu = () => {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("active");

    menuToggle.innerHTML = `
        <i data-lucide="x" aria-hidden="true"></i>
    `;

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Close navigation menu");

    createIcons();
};


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.contains("active");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });


    // Close menu when a navigation link is selected

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            closeMobileMenu();
        });

    });


    // Close menu when clicking outside navigation

    document.addEventListener("click", event => {

        const clickedInsideNavigation =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (
            navLinks.classList.contains("active") &&
            !clickedInsideNavigation
        ) {
            closeMobileMenu();
        }

    });


    // Close menu when Escape is pressed

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("active")
        ) {

            closeMobileMenu();

            menuToggle.focus();

        }

    });


    // Close mobile menu when returning to desktop layout

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileMenu();
        }

    });

}


// ------------------------------------------
// COUNTER ANIMATIONS
// ------------------------------------------

const counters = document.querySelectorAll(".counter");


const animateCounter = (counter) => {

    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target) || target < 0) {
        return;
    }

    const duration = 1800;

    const startTime = performance.now();

    const initialValue = 0;


    // Respect reduced-motion preferences

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (prefersReducedMotion) {

        counter.textContent = Math.floor(target).toLocaleString();

        return;
    }


    const updateCounter = (currentTime) => {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);

        // Ease-out animation

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue =
            initialValue + (target - initialValue) * easedProgress;


        counter.textContent =
            Math.floor(currentValue).toLocaleString();


        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            counter.textContent =
                Math.floor(target).toLocaleString();

        }

    };


    requestAnimationFrame(updateCounter);

};


// Observe counters and animate when visible

if (counters.length) {

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    counterObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.4
        });


        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        // Fallback for older browsers

        counters.forEach(counter => {
            animateCounter(counter);
        });

    }

}


// ------------------------------------------
// NEWSLETTER FORM
// ------------------------------------------

const newsletterForm = document.getElementById("newsletterForm");

const successMessage = document.getElementById("successMessage");


if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();


        if (!newsletterForm.checkValidity()) {

            newsletterForm.reportValidity();

            return;
        }


        const emailInput = newsletterForm.querySelector(
            'input[type="email"]'
        );

        const email = emailInput?.value.trim();


        if (!email) return;


        if (successMessage) {

            successMessage.textContent =
                "Thank you for your interest in Agri-Culture! " +
                "Newsletter registration is not yet connected. " +
                "Please check back soon.";

        }


        newsletterForm.reset();

    });

}


// ------------------------------------------
// ACTIVE NAVIGATION
// ------------------------------------------

const currentPage = window.location.pathname.split("/").pop() || "index.html";


if (navLinks) {

    navLinks.querySelectorAll("a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");

            link.removeAttribute("aria-current");

        }

    });

}


// ------------------------------------------
// FINAL ICON REFRESH
// ------------------------------------------

createIcons();
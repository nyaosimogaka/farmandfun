// ------------------------------------------
// ICONS
// ------------------------------------------

lucide.createIcons();


// ------------------------------------------
// AOS
// ------------------------------------------

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true
    });
}


// ------------------------------------------
// MOBILE NAVIGATION
// ------------------------------------------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon =
            navLinks.classList.contains("active")
                ? "x"
                : "menu";

        menuToggle.innerHTML =
            `<i data-lucide="${icon}"></i>`;

        lucide.createIcons();

    });


    // Close menu when a link is clicked

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.innerHTML =
                `<i data-lucide="menu"></i>`;

            lucide.createIcons();

        });

    });

}


// ------------------------------------------
// COUNTERS
// ------------------------------------------

const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {

    const target =
        Number(counter.getAttribute("data-target"));

    let count = 0;

    const speed = target / 150;

    const update = () => {

        count += speed;

        if (count < target) {

            counter.innerText =
                Math.floor(count).toLocaleString();

            requestAnimationFrame(update);

        } else {

            counter.innerText =
                target.toLocaleString();

        }

    };

    update();
};


if (counters.length) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    });

    counters.forEach(counter => {
        observer.observe(counter);
    });

}


// ------------------------------------------
// DARK MODE
// ------------------------------------------

const toggle =
    document.getElementById("themeToggle");

if (toggle) {

    toggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "agriculture-theme",
            isDark ? "dark" : "light"
        );

        toggle.innerHTML =
            `<i data-lucide="${isDark ? "sun" : "moon"}"></i>`;

        lucide.createIcons();

    });


    // Restore theme

    const savedTheme =
        localStorage.getItem("agriculture-theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        toggle.innerHTML =
            `<i data-lucide="sun"></i>`;

        lucide.createIcons();

    }

}


// ------------------------------------------
// NEWSLETTER
// ------------------------------------------

const newsletterForm =
    document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", e => {

        e.preventDefault();

        const successMessage =
            document.getElementById("successMessage");

        if (successMessage) {

            successMessage.textContent =
                "Thank you for joining Agri-Culture 🌱";

        }

        newsletterForm.reset();

    });

}
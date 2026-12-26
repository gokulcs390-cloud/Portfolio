
/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuBtn.textContent = "✕";
            menuBtn.setAttribute("aria-expanded", "true");
        } else {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
}

/* =========================================
   CLOSE MOBILE MENU AFTER CLICKING LINK
========================================= */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
});

/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);

/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const animatedElements = document.querySelectorAll(
    ".section-title, .about-text, .timeline-item, .skill-card, .project-card, .education-card, .contact-content"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries, observerInstance) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observerInstance.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach((element) => {
        element.classList.add("hidden");
        observer.observe(element);
    });
} else {
    animatedElements.forEach((element) => {
        element.classList.add("show");
    });
}

/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* =========================================
   UPDATE FOOTER YEAR
========================================= */

const footerParagraphs = document.querySelectorAll(".footer p");

if (footerParagraphs.length > 0) {
    const currentYear = new Date().getFullYear();

    footerParagraphs[0].textContent =
        `© ${currentYear} Gokul K. All Rights Reserved.`;
}

/* =========================================
   SCROLL TO TOP BUTTON
========================================= */

const scrollTopButton = document.createElement("button");

scrollTopButton.innerHTML = "↑";
scrollTopButton.className = "scroll-top";
scrollTopButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollTopButton);

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }
});

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log("Welcome to Gokul K's Portfolio 🚀");

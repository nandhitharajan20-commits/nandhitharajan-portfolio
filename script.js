/*=========================================
            LOADER
=========================================*/
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1800);
    }
});

/*=========================================
        HERO IMAGE SLIDER
=========================================*/
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let currentSlide = 0;

    function changeSlide() {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    setInterval(changeSlide, 5000);
}

/*=========================================
        SCROLL REVEAL
=========================================*/
const reveals = document.querySelectorAll("section");

function revealSections() {
    reveals.forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight - 120) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections();

/*=========================================
        BACK TO TOP BUTTON
=========================================*/
const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        topBtn.style.display = window.scrollY > 500 ? "block" : "none";
    });

    topBtn.onclick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}

/*=========================================
        SMOOTH NAVIGATION
=========================================*/
document.querySelectorAll("nav ul li a").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // Resume button should work normally
        if (!href.startsWith("#")) return;

        e.preventDefault();

        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });

});

/*=========================================
        CUSTOM CURSOR
=========================================*/
const cursor = document.createElement("div");
cursor.className = "cursor";
document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

/*=========================================
        SPOTLIGHT
=========================================*/
const spotlight = document.createElement("div");
spotlight.className = "spotlight";
document.body.appendChild(spotlight);

document.addEventListener("mousemove", e => {
    spotlight.style.left = e.clientX + "px";
    spotlight.style.top = e.clientY + "px";
});

/*=========================================
        PARTICLES
=========================================*/
function createParticle() {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * window.innerWidth + "px";

    particle.style.animationDuration = (5 + Math.random() * 6) + "s";

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 11000);

}

setInterval(createParticle, 350);

/*=========================================
        ACTIVE NAVIGATION
=========================================*/
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        if (pageYOffset >= section.offsetTop - 150) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

/*=========================================
        NAVBAR EFFECT
=========================================*/
const navbar = document.querySelector("nav");

if (navbar) {

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(0,0,0,.85)";
        navbar.style.backdropFilter = "blur(25px)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(255,255,255,.05)";
        navbar.style.boxShadow = "none";

    }

});

}

/*=========================================
        HERO TYPING
=========================================*/
const heroTitle = document.querySelector(".hero-content h2");

const words = [
    "Aspiring Software Developer",
    "Python Developer",
    "Frontend Developer",
    "AI Enthusiast"
];

if (heroTitle) {

let wordIndex = 0;

setInterval(() => {

    heroTitle.style.opacity = "0";

    setTimeout(() => {

        heroTitle.textContent = words[wordIndex];

        heroTitle.style.opacity = "1";

        wordIndex = (wordIndex + 1) % words.length;

    }, 500);

}, 3000);

}

/*=========================================
        SKILL CARDS
=========================================*/
document.querySelectorAll(".skill-card").forEach(card => {

card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-18px) scale(1.05)";
});

card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
});

});

/*=========================================
        CONTACT FORM
=========================================*/
const form = document.querySelector(".contact-form");

if (form) {

form.addEventListener("submit", e => {

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});

}

/*=========================================
        PARALLAX
=========================================*/
const heroImage = document.querySelector(".hero-slider");

if (heroImage) {

window.addEventListener("scroll", () => {

    heroImage.style.transform =
        "translateY(" + window.scrollY * 0.35 + "px)";

});

}

/*=========================================
        RIPPLE BUTTON
=========================================*/
document.querySelectorAll(".btn,.project-btn").forEach(button => {

button.addEventListener("click", function (e) {

    const circle = document.createElement("span");

    circle.className = "ripple";

    circle.style.left = e.offsetX + "px";
    circle.style.top = e.offsetY + "px";

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);

});

});

/*=========================================
        FADE ANIMATION
=========================================*/
const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

    if (entry.isIntersecting) {
        entry.target.classList.add("show");
    }

});

});

document.querySelectorAll(".project-card,.card,.skill-card,.certificate-card,.timeline-item,.info-box")
.forEach(el => observer.observe(el));

/*=========================================
        CONSOLE
=========================================*/
console.log("%cNR Portfolio Loaded Successfully",
"color:#D4AF37;font-size:18px;font-weight:bold;");

console.log("Designed by R. Nandhitha");
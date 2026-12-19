// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Scroll Reveal Animation
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".light-section, .detail-card, .education-card, .skill-card, .project-card"
).forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// Automatic Footer Year
document.querySelectorAll("footer").forEach(footer => {
    footer.innerHTML = footer.innerHTML.replace(
        "© 2026",
        "© " + new Date().getFullYear()
    );
});
document.getElementById("year").textContent =
    new Date().getFullYear();    
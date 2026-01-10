// Smooth scrolling for nav links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// Sticky navigation
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});

// Scroll reveal animation
const sections = document.querySelectorAll("section");
const revealOnScroll = () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Image lightbox preview
const images = document.querySelectorAll(".gallery img");

images.forEach(img => {
    img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.className = "lightbox";

        const largeImg = document.createElement("img");
        largeImg.src = img.src;

        overlay.appendChild(largeImg);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => overlay.remove());
    });
});

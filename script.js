// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Dark Mode
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Typing Effect
const text = ["Web Developer", "AI Enthusiast", "Software Engineer"];
let i = 0, j = 0;

function type() {
    if (j < text[i].length) {
        document.getElementById("typing").innerHTML += text[i].charAt(j);
        j++;
        setTimeout(type, 120);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (j > 0) {
        document.getElementById("typing").innerHTML =
            text[i].substring(0, j - 1);
        j--;
        setTimeout(erase, 60);
    } else {
        i = (i + 1) % text.length;
        setTimeout(type, 500);
    }
}

type();

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});
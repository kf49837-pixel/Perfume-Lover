/* =========================
   DARK MODE TOGGLE
========================= */
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeBtn.innerHTML = "☀️";
        } else {
            themeBtn.innerHTML = "🌙";
        }
    });
}

/* =========================
   ANIMATED COUNTERS
========================= */
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 200;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 15);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});

/* =========================
   TESTIMONIAL SLIDER
========================= */
const testimonials = document.querySelectorAll(".testimonial");
let currentTestimonial = 0;

if (testimonials.length > 0) {
    setInterval(() => {
        testimonials[currentTestimonial].classList.remove("active");
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonials[currentTestimonial].classList.add("active");
    }, 4000);
}

/* =========================
   NEWSLETTER SUBSCRIBE
========================= */
const subscribeBtn = document.querySelector(".newsletter button");

if (subscribeBtn) {
    subscribeBtn.addEventListener("click", () => {
        const emailInput = document.querySelector(".newsletter input");
        const email = emailInput ? emailInput.value.trim() : "";

        if (email === "") {
            alert("Please Enter Email Address");
        } else {
            alert("Thank You For Subscribing!");
            emailInput.value = "";
        }
    });
}

/* =========================
   SHOP NOW & EXPLORE BUTTONS
========================= */
const shopBtn = document.querySelector(".shop-btn");
if (shopBtn) {
    shopBtn.addEventListener("click", () => {
        const target = document.getElementById("collection");
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
}

const exploreBtn = document.querySelector(".explore-btn");
if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        const target = document.getElementById("story");
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
}

/* =========================
   PRODUCT CARD HOVER EFFECT
========================= */
const cards = document.querySelectorAll(".product-card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const x = e.offsetX;
        const y = e.offsetY;
        const rotateY = (-1 / 5 * x + 20);
        const rotateX = (4 / 30 * y - 20);

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    });
});

/* =========================
   GALLERY IMAGE EFFECT
========================= */
const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        img.classList.toggle("zoomed");
    });
});

/* =========================
   SCROLL PROGRESS BAR
========================= */
const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "#d4af37";
progressBar.style.width = "0%";
progressBar.style.zIndex = "9999";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrolled + "%";
    }
});

/* =========================
   FLOATING ANIMATION
========================= */
const heroImage = document.querySelector(".hero-image img");

if (heroImage) {
    setInterval(() => {
        heroImage.animate(
            [
                { transform: "translateY(0px)" },
                { transform: "translateY(-15px)" },
                { transform: "translateY(0px)" }
            ],
            {
                duration: 3000,
                iterations: 1
            }
        );
    }, 3000);
}

/* =========================
   AOS INITIALIZATION (SAFE)
========================= */
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1200,
        once: false
    });
}

/* =========================
   CONSOLE MESSAGE
========================= */
console.log("KANWAL AFRIN SHEIKH PERFUMES Loaded Successfully");
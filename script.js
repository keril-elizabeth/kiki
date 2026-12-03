/* =========================================
   ABHA'S 20TH BIRTHDAY WEBSITE
   JAVASCRIPT - PART 1
========================================= */


/* =========================================
   CUSTOM CURSOR
========================================= */

const customCursor = document.getElementById("customCursor");

if (customCursor) {
    document.addEventListener("mousemove", (event) => {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });
}


/* =========================================
   FLOATING DECORATIONS
========================================= */

const decorationsContainer = document.getElementById("decorations");

const decorationEmojis = [
    "💗",
    "🎀",
    "💋",
    "✨",
    "💕",
    "🌹",
    "🍓",
    "♡"
];

function createFloatingDecoration() {
    if (!decorationsContainer) return;

    const decoration = document.createElement("span");

    decoration.classList.add("floating-item");

    decoration.textContent =
        decorationEmojis[
            Math.floor(Math.random() * decorationEmojis.length)
        ];

    decoration.style.left = Math.random() * 100 + "vw";

    decoration.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    decoration.style.fontSize =
        (15 + Math.random() * 18) + "px";

    decoration.style.opacity =
        0.4 + Math.random() * 0.5;

    decorationsContainer.appendChild(decoration);

    setTimeout(() => {
        decoration.remove();
    }, 17000);
}

if (decorationsContainer) {
    for (let i = 0; i < 12; i++) {
        setTimeout(createFloatingDecoration, i * 300);
    }

    setInterval(createFloatingDecoration, 900);
}


/* =========================================
   SURPRISE BUTTON
========================================= */

const surpriseButton = document.getElementById("surpriseButton");
const surpriseSection = document.getElementById("surpriseSection");

if (surpriseButton && surpriseSection) {
    surpriseButton.addEventListener("click", () => {

        surpriseSection.classList.remove("hidden");

        surpriseSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createCelebration();
    });
}


/* =========================================
   CELEBRATION EFFECT
========================================= */

function createCelebration() {
    const celebrationEmojis = [
        "💗",
        "🎀",
        "✨",
        "💕",
        "🌹",
        "💋"
    ];

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            celebrationEmojis[
                Math.floor(Math.random() * celebrationEmojis.length)
            ];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.fontSize =
            (18 + Math.random() * 18) + "px";

        particle.style.zIndex = "999";
        particle.style.pointerEvents = "none";

        particle.style.transition =
            "transform 3s ease, opacity 3s ease";

        document.body.appendChild(particle);

        requestAnimationFrame(() => {
            particle.style.transform =
                `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 360}deg)`;

            particle.style.opacity = "0";
        });

        setTimeout(() => {
            particle.remove();
        }, 3200);
    }
}


/* =========================================
   LETTER POPUP
========================================= */

const letterButton = document.getElementById("letterButton");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");

function openLetter() {
    if (!letterOverlay) return;

    letterOverlay.classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeLetterPopup() {
    if (!letterOverlay) return;

    letterOverlay.classList.remove("active");

    document.body.style.overflow = "";
}

if (letterButton) {
    letterButton.addEventListener("click", openLetter);
}

if (closeLetter) {
    closeLetter.addEventListener("click", closeLetterPopup);
}

if (letterOverlay) {

    letterOverlay.addEventListener("click", (event) => {

        if (event.target === letterOverlay) {
            closeLetterPopup();
        }

    });

}

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLetterPopup();
    }

});
/* =========================================
   BIRTHDAY CAKE - BLOW OUT CANDLES
========================================= */

const cake = document.getElementById("cake");
const cakeButton = document.getElementById("cakeButton");
const wishMessage = document.getElementById("wishMessage");

if (cakeButton && cake) {

    cakeButton.addEventListener("click", () => {

        cake.classList.add("cake-blown");

        if (wishMessage) {
            wishMessage.textContent =
                "Make a wish, Abha! May your twenties be magical! 💗✨";
        }

        cakeButton.textContent = "WISH MADE! 💕";

        cakeButton.disabled = true;

        createCelebration();

    });

}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* =========================================
   SMOOTH SCROLL FOR PAGE LINKS
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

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

/* =====================================
   LETTER BUTTON - WORKING FIX
===================================== */

let letterButton = document.getElementById("letterButton");
let letterOverlay = document.getElementById("letterOverlay");
let closeLetter = document.getElementById("closeLetter");

// Remove old click handlers
if (letterButton) {
    const newButton = letterButton.cloneNode(true);
    letterButton.replaceWith(newButton);
    letterButton = newButton;
}

if (closeLetter) {
    const newClose = closeLetter.cloneNode(true);
    closeLetter.replaceWith(newClose);
    closeLetter = newClose;
}

if (letterOverlay) {
    const newOverlay = letterOverlay.cloneNode(true);
    letterOverlay.replaceWith(newOverlay);
    letterOverlay = newOverlay;
}

// Open letter
if (letterButton && letterOverlay) {
    letterButton.addEventListener("click", () => {
        letterOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

// Close letter
if (closeLetter && letterOverlay) {
    closeLetter.addEventListener("click", () => {
        letterOverlay.classList.remove("active");
        document.body.style.overflow = "";
    });
}

// Close when clicking outside the letter
if (letterOverlay) {
    letterOverlay.addEventListener("click", (event) => {
        if (event.target === letterOverlay) {
            letterOverlay.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
}

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && letterOverlay) {
        letterOverlay.classList.remove("active");
        document.body.style.overflow = "";
    }
});
/* =========================================
   END OF BIRTHDAY WEBSITE SCRIPT
========================================= */

console.log("Abha's birthday website is ready! 🎀💗");

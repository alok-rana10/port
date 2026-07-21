```javascript id="r7kq2n"
/* ===================================
   PREMIUM PORTFOLIO SCRIPT
   Alok Rana
=================================== */

document.addEventListener("DOMContentLoaded", () => {

    customCursor();
    smoothScrolling();
    navbarEffect();
    revealOnScroll();
    activeNavigation();
    projectTiltEffect();
    createMouseGlow();

});

/* ===================================
   CUSTOM CURSOR
=================================== */

function customCursor() {

    const cursor =
        document.querySelector(".cursor");

    if (!cursor) return;

    document.addEventListener(
        "mousemove",
        (e) => {

            cursor.style.left =
                e.clientX + "px";

            cursor.style.top =
                e.clientY + "px";
        }
    );

    const hoverItems =
        document.querySelectorAll(
            "a, button, .project-card, .glass-card"
        );

    hoverItems.forEach(item => {

        item.addEventListener(
            "mouseenter",
            () => {

                cursor.style.transform =
                    "translate(-50%,-50%) scale(2)";
            }
        );

        item.addEventListener(
            "mouseleave",
            () => {

                cursor.style.transform =
                    "translate(-50%,-50%) scale(1)";
            }
        );

    });

}

/* ===================================
   SMOOTH SCROLL
=================================== */

function smoothScrolling() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    links.forEach(link => {

        link.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (!target) return;

                window.scrollTo({

                    top:
                        target.offsetTop - 100,

                    behavior: "smooth"

                });

            }
        );

    });

}

/* ===================================
   NAVBAR SCROLL EFFECT
=================================== */

function navbarEffect() {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 80) {

                navbar.style.background =
                    "rgba(10,15,25,.9)";

                navbar.style.boxShadow =
                    "0 10px 40px rgba(0,0,0,.35)";

            } else {

                navbar.style.background =
                    "rgba(17,24,39,.55)";

                navbar.style.boxShadow =
                    "none";
            }

        }
    );

}

/* ===================================
   REVEAL ANIMATION
=================================== */

function revealOnScroll() {

    const elements =
        document.querySelectorAll(
            ".glass-card, .project-card, .section-heading"
        );

    const observer =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

    elements.forEach(el => {

        el.style.opacity = "0";

        el.style.transform =
            "translateY(60px)";

        el.style.transition =
            "all .8s ease";

        observer.observe(el);

    });

}

/* ===================================
   ACTIVE NAVIGATION
=================================== */

function activeNavigation() {

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(
            ".nav-links a"
        );

    window.addEventListener(
        "scroll",
        () => {

            let current = "";

            sections.forEach(section => {

                const sectionTop =
                    section.offsetTop - 150;

                const sectionHeight =
                    section.clientHeight;

                if (
                    pageYOffset >= sectionTop &&
                    pageYOffset <
                    sectionTop + sectionHeight
                ) {

                    current =
                        section.getAttribute("id");

                }

            });

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + current
                ) {

                    link.classList.add("active");

                }

            });

        }
    );

}

/* ===================================
   PROJECT 3D TILT EFFECT
=================================== */

function projectTiltEffect() {

    const cards =
        document.querySelectorAll(
            ".project-card"
        );

    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            (e) => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    e.clientX - rect.left;

                const y =
                    e.clientY - rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    (y - centerY) / 18;

                const rotateY =
                    (centerX - x) / 18;

                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-10px)
                    `;
            }
        );

        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(0)
                    rotateY(0)
                    translateY(0)
                    `;
            }
        );

    });

}

/* ===================================
   MOUSE GLOW EFFECT
=================================== */

function createMouseGlow() {

    const glow =
        document.createElement("div");

    glow.style.position = "fixed";

    glow.style.width = "300px";

    glow.style.height = "300px";

    glow.style.borderRadius = "50%";

    glow.style.pointerEvents = "none";

    glow.style.zIndex = "-1";

    glow.style.filter = "blur(90px)";

    glow.style.background =
        "rgba(124,58,237,.18)";

    document.body.appendChild(glow);

    document.addEventListener(
        "mousemove",
        (e) => {

            glow.style.left =
                e.clientX - 150 + "px";

            glow.style.top =
                e.clientY - 150 + "px";

        }
    );

}

/* ===================================
   COUNTER ANIMATION
=================================== */

const counters =
    document.querySelectorAll(
        ".hero-stats h3"
    );

const counterObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(
                        entry.target
                    );

                    counterObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.5
        }

    );

counters.forEach(counter => {

    counterObserver.observe(counter);

});

function animateCounter(counter) {

    const target =
        parseInt(
            counter.innerText
        );

    let count = 0;

    const increment =
        target / 60;

    function update() {

        count += increment;

        if (count < target) {

            counter.innerText =
                Math.floor(count) + "+";

            requestAnimationFrame(update);

        } else {

            counter.innerText =
                target + "+";

        }

    }

    update();

}

/* ===================================
   TYPEWRITER EFFECT
=================================== */

const heroTag =
    document.querySelector(".hero-tag");

if (heroTag) {

    const text =
        heroTag.textContent;

    heroTag.textContent = "";

    let index = 0;

    function typeWriter() {

        if (index < text.length) {

            heroTag.textContent +=
                text.charAt(index);

            index++;

            setTimeout(
                typeWriter,
                40
            );

        }

    }

    typeWriter();

}

/* ===================================
   CONSOLE MESSAGE
=================================== */

console.log(
"%c🚀 Alok Rana Portfolio Loaded",
"font-size:18px;color:#7c3aed;font-weight:bold;"
);

console.log(
"%cFrontend Developer | Python Developer",
"font-size:14px;color:#06b6d4;"
);
```


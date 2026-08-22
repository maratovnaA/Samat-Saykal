/* =========================================================
   WEDDING INVITATION
   SAMAT & SAIKAL
   29.09.2026
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const envelopeScreen =
    document.getElementById("envelope-screen");

const envelope =
    document.querySelector(".envelope");

const openInvitation =
    document.getElementById("openInvitation");

const mainContent =
    document.getElementById("main-content");

const music =
    document.getElementById("weddingMusic");

const musicControl =
    document.getElementById("musicControl");


/* =========================================================
   OPEN INVITATION
========================================================= */

openInvitation.addEventListener("click", () => {

    envelope.classList.add("opening");

    /*
        Музыка начинает играть после действия пользователя.
        Это важно, потому что современные браузеры
        блокируют автоматический autoplay.
    */

    music.volume = 0.45;

    music.play()
        .then(() => {
            musicControl.classList.add("playing");
        })
        .catch(() => {
            console.log(
                "Музыканы браузер автоматтык баштоого уруксат берген жок."
            );
        });


    setTimeout(() => {

        mainContent.classList.add("visible");

    }, 800);


    setTimeout(() => {

        envelopeScreen.classList.add("opened");

        document.body.style.overflowY = "auto";

    }, 1800);

});


/* =========================================================
   MUSIC BUTTON
========================================================= */

musicControl.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        musicControl.classList.add("playing");

    } else {

        music.pause();

        musicControl.classList.remove("playing");

    }

});


/* =========================================================
   COUNTDOWN
========================================================= */

const weddingDate =
    new Date("2026-09-29T17:00:00+06:00");

function updateCountdown() {

    const now = new Date();

    const difference =
        weddingDate.getTime() - now.getTime();


    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference /
                (1000 * 60 * 60)) %
                24
        );

    const minutes =
        Math.floor(
            (difference /
                (1000 * 60)) %
                60
        );

    const seconds =
        Math.floor(
            (difference / 1000) %
            60
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================================
   PARTICLES
========================================================= */

const particlesContainer =
    document.getElementById("particles");

function createParticles() {

    const amount =
        window.innerWidth < 600
            ? 22
            : 40;


    for (let i = 0; i < amount; i++) {

        const particle =
            document.createElement("div");

        particle.className = "particle";


        const size =
            Math.random() * 4 + 2;

        particle.style.width =
            `${size}px`;

        particle.style.height =
            `${size}px`;

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${Math.random() * 15 + 12}s`;

        particle.style.animationDelay =
            `${Math.random() * 10}s`;

        particlesContainer.appendChild(particle);
    }
}

createParticles();


/* =========================================================
   FLOATING PETALS
========================================================= */

const petalsContainer =
    document.querySelector(".floating-petals");

const flowerSymbols = [
    "✿",
    "❀",
    "❁",
    "✽",
    "·"
];

function createPetals() {

    const amount =
        window.innerWidth < 600
            ? 10
            : 18;


    for (let i = 0; i < amount; i++) {

        const petal =
            document.createElement("span");

        petal.className = "petal";

        petal.textContent =
            flowerSymbols[
                Math.floor(
                    Math.random() *
                    flowerSymbols.length
                )
            ];


        petal.style.left =
            `${Math.random() * 100}%`;

        petal.style.fontSize =
            `${Math.random() * 15 + 10}px`;

        petal.style.animationDuration =
            `${Math.random() * 14 + 10}s`;

        petal.style.animationDelay =
            `${Math.random() * 15}s`;

        petalsContainer.appendChild(petal);
    }
}

createPetals();


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },
        {
            threshold: .15
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   RSVP
========================================================= */

const rsvpForm =
    document.getElementById("rsvpForm");

const guestName =
    document.getElementById("guestName");

const attendanceValue =
    document.getElementById("attendanceValue");

const attendanceButtons =
    document.querySelectorAll(
        ".attendance-btn"
    );


/*
=========================================================
ВАЖНО

Бул номерди сиздин WhatsApp номериңизге алмаштырыңыз.

Формат:

996XXXXXXXXX

"+" белгиси жок.
Боштук жок.
Мисалы:

996700123456
=========================================================
*/

const WHATSAPP_NUMBER =
    "996702058375";


/* answer selection */

attendanceButtons.forEach(button => {

    button.addEventListener("click", () => {

        attendanceButtons.forEach(btn => {

            btn.classList.remove(
                "selected"
            );

        });

        button.classList.add(
            "selected"
        );

        attendanceValue.value =
            button.dataset.answer;

    });

});


/* submit */

rsvpForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        guestName.value.trim();

    const answer =
        attendanceValue.value;


    if (!name) {

        alert(
            "Сураныч, аты-жөнүңүздү жазыңыз."
        );

        return;
    }


    if (!answer) {

        alert(
            "Сураныч, жоопту тандаңыз."
        );

        return;
    }


    const message =
`💌 Үйлөнүү тоюна жооп

Самат & Сайкалдын тою

👤 Конок:
${name}

💍 Жооп:
${answer}

📅 29.09.2026

📍 Каракол, кафе «Соно»
Боронбай Хан көчөсү, 77`;


    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=` +
        encodeURIComponent(message);

       


    window.open(
        whatsappURL,
        "_blank"
    );

});


/* =========================================================
   PARALLAX BACKGROUND
========================================================= */

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        window.requestAnimationFrame(() => {

            const scrollY =
                window.scrollY;

            const photoOne =
                document.querySelector(
                    ".photo-one"
                );

            const photoTwo =
                document.querySelector(
                    ".photo-two"
                );


            if (photoOne) {

                photoOne.style.transform =
                    `scale(1.08)
                     translateY(${scrollY * 0.015}px)`;

            }


            if (photoTwo) {

                photoTwo.style.transform =
                    `scale(1.1)
                     translateY(${scrollY * -0.01}px)`;

            }


            ticking = false;

        });

        ticking = true;

    }

});


/* =========================================================
   CURSOR TRAIL — DESKTOP
========================================================= */

if (window.innerWidth > 900) {

    let lastTrail = 0;

    document.addEventListener(
        "mousemove",
        event => {

            const now =
                Date.now();

            if (now - lastTrail < 45) {
                return;
            }

            lastTrail = now;


            const dot =
                document.createElement("div");

            dot.style.position =
                "fixed";

            dot.style.left =
                `${event.clientX}px`;

            dot.style.top =
                `${event.clientY}px`;

            dot.style.width =
                "5px";

            dot.style.height =
                "5px";

            dot.style.borderRadius =
                "50%";

            dot.style.background =
                "#b58b52";

            dot.style.pointerEvents =
                "none";

            dot.style.zIndex =
                "9998";

            dot.style.opacity =
                ".35";

            dot.style.transform =
                "translate(-50%, -50%)";

            dot.style.transition =
                "all .8s ease";

            document.body.appendChild(dot);


            requestAnimationFrame(() => {

                dot.style.opacity = "0";

                dot.style.transform =
                    "translate(-50%, -50%) scale(2)";

            });


            setTimeout(() => {

                dot.remove();

            }, 800);

        }
    );

}


/* =========================================================
   PREVENT SCROLL WHILE ENVELOPE IS CLOSED
========================================================= */

document.body.style.overflowY = "hidden";
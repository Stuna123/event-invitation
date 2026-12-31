/* =========================
   1. IMPORTS
   ========================= */
import { startCountdown } from "./countdown.js";
import { EVENT } from "./config.js";

/* =========================
   2. DOM ELEMENTS
   ========================= */

const folderScreen = document.getElementById("folder-screen");
const loadingScreen = document.getElementById("loading-screen");
const invitationScreen = document.getElementById("invitation-screen");

const folder = folderScreen.querySelector(".folder");

const openButton = document.getElementById("open-button");
const replayButton = document.getElementById("replay-button");

const loadingMessage = document.getElementById("loading-message");
const invitationTitle = document.getElementById("event-title");

let stopCountdown = () => {};

/* =========================
   3. EVENT INFORMATION
   ========================= */

function renderEvent() {
    document.getElementById("invitation-reference").textContent =
        `RÉF. : ${EVENT.reference}`;

    invitationTitle.textContent = EVENT.title;

    document.getElementById("event-date").textContent =
        EVENT.date;

    document.getElementById("event-time").textContent =
        EVENT.time;

    document.getElementById("event-location").textContent =
        EVENT.location;

    document.getElementById("event-dress-code").textContent =
        EVENT.dressCode;
}

/* =========================
   4. SCREEN MANAGEMENT
   ========================= */

const screens = [
    folderScreen,
    loadingScreen,
    invitationScreen
];

function showScreen(activeScreen) {
    screens.forEach((screen) => {
        screen.hidden = screen !== activeScreen;
    });
}

/* =========================
   5. UTILITIES
   ========================= */

function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function prefersReducedMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

/* =========================
   6. OPEN INVITATION
   ========================= */

async function openInvitation() {
    openButton.disabled = true;

    const reducedMotion = prefersReducedMotion();

    if (!reducedMotion) {
        folder.classList.add("is-leaving");

        await wait(500);
    }

    loadingMessage.textContent = "Ouverture du dossier…";

    showScreen(loadingScreen);

    if (!reducedMotion) {
        await wait(800);

        loadingMessage.textContent =
            "Déchiffrement du contenu…";

        await wait(800);

        loadingMessage.textContent =
            "Presque prêt…";

        await wait(800);
    }

    showScreen(invitationScreen);

    stopCountdown();

    stopCountdown = startCountdown(
        EVENT.dayStartAt,
        EVENT.dayEndAt
    );

    invitationTitle.focus();

    if (!reducedMotion) {
        createConfetti();
    }
}

/* =========================
   7. CONFETTI
   ========================= */

function createConfetti() {
    const colors = [
        "#c9a44c",
        "#e8cf8a",
        "#fff3cf",
        "#efe6d2"
    ];

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 50; i++) {
        const spark = document.createElement("div");

        spark.className = "spark";

        spark.setAttribute("aria-hidden", "true");

        spark.style.left = `${Math.random() * 100}vw`;

        spark.style.backgroundColor =
            colors[i % colors.length];

        spark.style.animationDuration =
            `${2.5 + Math.random() * 2.5}s`;

        spark.style.animationDelay =
            `${Math.random() * 0.8}s`;

        fragment.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 6000);
    }

    document.body.appendChild(fragment);
}

/* =========================
   8. REPLAY INVITATION
   ========================= */

function replayInvitation() {
    stopCountdown();
    document.querySelectorAll(".spark").forEach((spark) => {
        spark.remove();
    });

    folder.classList.remove("is-leaving");

    openButton.disabled = false;

    showScreen(folderScreen);

    openButton.focus();
}

/* =========================
   9. INITIALIZATION
   ========================= */

function init() {
    renderEvent();

    invitationTitle.tabIndex = -1;

    showScreen(folderScreen);

    openButton.addEventListener("click", openInvitation);

    replayButton.addEventListener("click", replayInvitation);
}

init();
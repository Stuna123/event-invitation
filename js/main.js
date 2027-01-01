
/* =========================
   1. IMPORTS
   ========================= */

import { EVENT } from "./config.js";
import { startCountdown } from "./countdown.js";
import { getGuestFromUrl } from "./guests.js";
import { renderQrCode } from "./qrcode.js";
import { initRsvp } from "./rsvp.js";

/* =========================
   2. DOM ELEMENTS
   ========================= */

const folderScreen = document.getElementById("folder-screen");
const invitationScreen = document.getElementById("invitation-screen");

const openButton = document.getElementById("open-button");
const replayButton = document.getElementById("replay-button");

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
   4. GUEST PERSONALIZATION
   ========================= */

function renderGuest(guest) {
    const guestName = document.getElementById("guest-name");

    const invitationGuest =
        document.getElementById("invitation-guest");

    if (!guest) {
        guestName.textContent = "Invité";

        invitationGuest.textContent = "Cher invité";

        return;
    }

    guestName.textContent = guest.name;

    invitationGuest.textContent =
        `Invitation personnelle — ${guest.name}`;

    document.getElementById("invitation-reference").textContent =
        `RÉF. : ${guest.reference}`;
}

/* =========================
   5. SCREEN MANAGEMENT
   ========================= */

const screens = [
    folderScreen,
    invitationScreen
];

function showScreen(activeScreen) {
    screens.forEach((screen) => {
        screen.hidden = screen !== activeScreen;
    });
}

/* =========================
   6. UTILITIES
   ========================= */

function prefersReducedMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

/* =========================
   7. OPEN INVITATION
   ========================= */

function openInvitation() {
    openButton.disabled = true;

    showScreen(invitationScreen);

    stopCountdown();

    stopCountdown = startCountdown(
        EVENT.dayStartAt,
        EVENT.dayEndAt
    );

    invitationTitle.focus();

    if (!prefersReducedMotion()) {
        createConfetti();
    }
}

/* =========================
   8. CONFETTI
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

        spark.style.left =
            `${Math.random() * 100}vw`;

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
   9. REPLAY INVITATION
   ========================= */

function replayInvitation() {
    stopCountdown();

    document.querySelectorAll(".spark").forEach((spark) => {
        spark.remove();
    });

    openButton.disabled = false;

    showScreen(folderScreen);

    openButton.focus();
}

/* =========================
   10. INITIALIZATION
   ========================= */

function init() {
    renderEvent();

    const guest = getGuestFromUrl(
        window.location.search
    );

    renderGuest(guest);

    renderQrCode(guest);

    initRsvp();

    invitationTitle.tabIndex = -1;

    showScreen(folderScreen);

    openButton.addEventListener(
        "click",
        openInvitation
    );

    replayButton.addEventListener(
        "click",
        replayInvitation
    );
}

init();

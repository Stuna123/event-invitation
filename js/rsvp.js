/* =========================
   RSVP CONFIGURATION
   ========================= */

const RSVP_MESSAGES = {
    yes: "Choix simulé : présence confirmée.",
    no: "Choix simulé : absence.",
    later: "Choix simulé : réponse reportée."
};

/* =========================
   RSVP INITIALIZATION
   ========================= */

export function initRsvp() {
    const buttons = document.querySelectorAll(
        ".rsvp-btn"
    );

    const message = document.getElementById(
        "rsvp-message"
    );

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const response = button.dataset.rsvp;

            buttons.forEach((item) => {
                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );
            });

            message.textContent =
                RSVP_MESSAGES[response];
        });
    });
}
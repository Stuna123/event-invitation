/* =========================
   QR CODE GENERATION
   ========================= */

export function renderQrCode(guest) {
    const container = document.getElementById("qr-code");
    const link = document.getElementById("qr-link");
    const status = document.getElementById("qr-status");

    const invitationUrl = new URL(
        window.location.pathname,
        window.location.origin
    );

    if (guest) {
        invitationUrl.searchParams.set(
            "guest",
            guest.id
        );
    }

    link.href = invitationUrl.href;

    container.replaceChildren();

    if (typeof window.QRCode !== "function") {
        container.hidden = true;

        status.hidden = false;
        status.textContent =
            "QR code indisponible. Utilisez le lien.";

        return;
    }

    container.hidden = false;
    status.hidden = true;

    new window.QRCode(container, {
        text: invitationUrl.href,
        width: 176,
        height: 176,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
    });
}
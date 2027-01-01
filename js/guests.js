/* =========================
   1. DEMO GUESTS
   ========================= */

const DEMO_GUESTS = [
    {
        id: "demo-01",
        name: "Jean Dupont",
        reference: "DGC/2027/DEMO-001"
    },
    {
        id: "demo-02",
        name: "Marie Laurent",
        reference: "DGC/2027/DEMO-002"
    },
    {
        id: "demo-03",
        name: "Paul Martin",
        reference: "DGC/2027/DEMO-003"
    }
];

/* =========================
   2. GUEST RESOLUTION
   ========================= */

export function getGuestFromUrl(search) {
    const params = new URLSearchParams(search);

    const guestId = params.get("guest");

    const guest = DEMO_GUESTS.find(
        (guest) => guest.id === guestId
    );

    return guest ?? null;
}
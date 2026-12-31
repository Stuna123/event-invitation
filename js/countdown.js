/* =========================
   1. TIME CALCULATION
   ========================= */

export function getRemainingTime(target, now = Date.now()) {
    const difference = Math.max(0, target - now);

    const totalSeconds = Math.ceil(difference / 1000);

    return {
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor(totalSeconds / 3600) % 24,
        minutes: Math.floor(totalSeconds / 60) % 60,
        seconds: totalSeconds % 60
    };
}

/* =========================
   2. RENDERING
   ========================= */

function formatNumber(value) {
    return String(value).padStart(2, "0");
}

function renderCountdown(time) {
    document.getElementById("days").textContent =
        formatNumber(time.days);

    document.getElementById("hours").textContent =
        formatNumber(time.hours);

    document.getElementById("minutes").textContent =
        formatNumber(time.minutes);

    document.getElementById("seconds").textContent =
        formatNumber(time.seconds);
}

/* =========================
   3. COUNTDOWN LIFECYCLE
   ========================= */

export function startCountdown(dayStartAt, dayEndAt) {
    const target = new Date(dayStartAt).getTime();
    const dayEnd = new Date(dayEndAt).getTime();

    const countdown = document.getElementById("countdown");
    const status = document.getElementById("countdown-status");

    let intervalId = null;

    function stop() {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    function setStatus(message) {
        if (status.textContent !== message) {
            status.textContent = message;
        }
    }

    function update() {
        const now = Date.now();

        if (now >= dayEnd) {
            countdown.hidden = true;
            setStatus("La date de l'événement est passée.");
            return false;
        }

        if (now >= target) {
            countdown.hidden = true;
            setStatus("C'est aujourd'hui !");
            return true;
        }

        countdown.hidden = false;

        setStatus("Jusqu'au jour J");

        renderCountdown(
            getRemainingTime(target, now)
        );

        return true;
    }

    if (
        !Number.isFinite(target) ||
        !Number.isFinite(dayEnd) ||
        dayEnd <= target
    ) {
        countdown.hidden = true;
        setStatus("Date à confirmer.");

        return stop;
    }

    if (update()) {
        intervalId = setInterval(() => {
            if (!update()) {
                stop();
            }
        }, 1000);
    }

    return stop;
}
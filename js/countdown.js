// ========================================
// CUENTA REGRESIVA XV AÑOS
// ========================================

// Fecha del evento
const eventDate = new Date("2026-08-01T17:30:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = eventDate - now;

    // Si ya llegó el día
    if (distance <= 0) {

        document.getElementById("countdown").innerHTML = `
            <div class="countdown-finished">
                <h2>🎉 ¡Hoy es el gran día! 🎉</h2>
                <p>Gracias por acompañarme en este momento tan especial.</p>
            </div>
        `;

        clearInterval(timer);

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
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

const timer = setInterval(updateCountdown, 1000);
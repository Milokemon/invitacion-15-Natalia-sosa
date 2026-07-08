function openInvitation() {

    const envelope = document.getElementById("envelope");
    const flap = document.querySelector(".envelope-flap");
    const letter = document.querySelector(".letter");
    const seal = document.querySelector(".seal");

    const music = document.getElementById("music");

    // Evita doble click
    envelope.onclick = null;

    // 1. Sello desaparece
    seal.classList.add("hide-seal");

    // 2. Abre solapa
    setTimeout(() => {
        flap.classList.add("open-flap");
    }, 300);

    // 3. Sale la carta
    setTimeout(() => {
        letter.style.zIndex = "20";
        letter.classList.add("show-letter");
    }, 1200);

    // 4. Empieza transición de salida del sobre
    setTimeout(() => {
        document.getElementById("welcome-screen").style.opacity = "0";
    }, 2600);

    // 🎵 4.5 Música empieza ANTES de cambiar pantalla (mejor experiencia)
    setTimeout(() => {
        if (music) {
            music.volume = 0; // empieza en silencio
            music.play().then(() => {

                // 🔥 fade in suave
                let vol = 0;
                const fade = setInterval(() => {
                    if (vol < 0.6) {
                        vol += 0.02;
                        music.volume = vol;
                    } else {
                        clearInterval(fade);
                    }
                }, 80);

            }).catch(() => {
                console.log("Autoplay bloqueado por el navegador");
            });
        }
    }, 2400);

    // 5. Muestra invitación
    setTimeout(() => {
        const welcome = document.getElementById("welcome-screen");
        const invitation = document.getElementById("invitation");
        const btn = document.getElementById("musicButton");

        welcome.style.display = "none";
        invitation.style.display = "block";

        if (btn) {
            btn.style.display = "flex";
        }

    }, 3300);
}
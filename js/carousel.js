// ========================================
// COVERFLOW - Invitación XV
// ========================================

const covers = document.querySelectorAll(".cover");
const track = document.querySelector(".coverflow-track");
const dotsContainer = document.querySelector(".coverflow-dots");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let current = 2;
let autoPlay;

// Si no existe el carrusel, salir
if (!covers.length) {
    console.warn("No se encontraron imágenes del carrusel.");
} else {

    // Crear indicadores
    covers.forEach((cover, index) => {

        const dot = document.createElement("span");
        dot.classList.add("dot");

        if (index === current)
            dot.classList.add("active");

        dot.addEventListener("click", () => {

            current = index;
            updateCarousel();

        });

        dotsContainer.appendChild(dot);

    });

    const dots = document.querySelectorAll(".dot");

    // ==============================
    // Actualizar Coverflow
    // ==============================

    function updateCarousel() {

        covers.forEach((cover, index) => {

            let offset = index - current;

            // Carrusel infinito
            if (offset > covers.length / 2)
                offset -= covers.length;

            if (offset < -covers.length / 2)
                offset += covers.length;

            cover.style.opacity = "0";
            cover.style.pointerEvents = "none";
            cover.style.zIndex = "0";

            switch (offset) {

                case 0:

                    cover.style.left = "50%";
                    cover.style.transform =
                        "translate(-50%,-50%) scale(1)";
                    cover.style.opacity = "1";
                    cover.style.zIndex = "5";
                    cover.style.pointerEvents = "auto";
                    break;

                case -1:

                    cover.style.left = "28%";
                    cover.style.transform =
                        "translate(-50%,-50%) scale(.82) rotateY(35deg)";
                    cover.style.opacity = ".85";
                    cover.style.zIndex = "4";
                    cover.style.pointerEvents = "auto";
                    break;

                case 1:

                    cover.style.left = "72%";
                    cover.style.transform =
                        "translate(-50%,-50%) scale(.82) rotateY(-35deg)";
                    cover.style.opacity = ".85";
                    cover.style.zIndex = "4";
                    cover.style.pointerEvents = "auto";
                    break;

                case -2:

                    cover.style.left = "10%";
                    cover.style.transform =
                        "translate(-50%,-50%) scale(.62) rotateY(55deg)";
                    cover.style.opacity = ".35";
                    cover.style.zIndex = "3";
                    break;

                case 2:

                    cover.style.left = "90%";
                    cover.style.transform =
                        "translate(-50%,-50%) scale(.62) rotateY(-55deg)";
                    cover.style.opacity = ".35";
                    cover.style.zIndex = "3";
                    break;

            }

        });

        dots.forEach((dot, index) => {

            dot.classList.toggle("active", index === current);

        });

    }

    // ==============================
    // Navegación
    // ==============================

    function nextSlide() {

        current++;

        if (current >= covers.length)
            current = 0;

        updateCarousel();

    }

    function prevSlide() {

        current--;

        if (current < 0)
            current = covers.length - 1;

        updateCarousel();

    }

    nextBtn.addEventListener("click", nextSlide);

    prevBtn.addEventListener("click", prevSlide);

    // ==============================
    // Click en imágenes laterales
    // ==============================

    covers.forEach((cover, index) => {

        cover.addEventListener("click", () => {

            current = index;
            updateCarousel();

        });

    });

    // ==============================
    // Swipe móvil
    // ==============================

    let startX = 0;

    track.addEventListener("touchstart", e => {

        startX = e.touches[0].clientX;

    });

    track.addEventListener("touchend", e => {

        const endX = e.changedTouches[0].clientX;

        if (startX - endX > 50)
            nextSlide();

        if (endX - startX > 50)
            prevSlide();

    });

    // ==============================
    // AutoPlay
    // ==============================

    function startAutoPlay() {

        autoPlay = setInterval(nextSlide, 5000);

    }

    function stopAutoPlay() {

        clearInterval(autoPlay);

    }

    track.addEventListener("mouseenter", stopAutoPlay);

    track.addEventListener("mouseleave", startAutoPlay);

    // ==============================
    // Iniciar
    // ==============================

    updateCarousel();

    startAutoPlay();

}
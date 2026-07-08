const music = document.getElementById("music");
const btn = document.getElementById("musicButton");
const vinyl = document.querySelector(".vinyl");

let playing = false;

btn.addEventListener("click", () => {
    if (!playing) {
        music.play();
        btn.innerHTML = "⏸";
        vinyl.style.animationPlayState = "running";
    } else {
        music.pause();
        btn.innerHTML = "▶";
        vinyl.style.animationPlayState = "paused";
    }

    playing = !playing;
});
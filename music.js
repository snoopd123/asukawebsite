const song = new Audio("audio/BAREFOOT IN THE PARK.mp3");
const events = ["click", "touchend", "keydown", "wheel"];

function startMusic() {
    song.play().then(() => {
        events.forEach(e => window.removeEventListener(e, startMusic));
    }).catch(() => {});
}

if (localStorage.getItem("musicPlaying") === "yes") {
    song.currentTime = Number(localStorage.getItem("musicTime")) || 0;
    song.play().catch(() => {
        // Blocked: try again on the visitor's first click, tap, key press or wheel
        events.forEach(e => window.addEventListener(e, startMusic));
    });
}

song.addEventListener("timeupdate", () => localStorage.setItem("musicTime", song.currentTime));
song.addEventListener("ended", () => {
    localStorage.setItem("musicPlaying", "no");
    localStorage.setItem("musicTime", 0);
});
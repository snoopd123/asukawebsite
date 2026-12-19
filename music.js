const song = new Audio("audio/BAREFOOT IN THE PARK.mp3");

if (localStorage.getItem("musicPlaying") === "yes") {
    song.currentTime = Number(localStorage.getItem("musicTime")) || 0;
    song.play().catch(() => {});
}

song.addEventListener("timeupdate", () => localStorage.setItem("musicTime", song.currentTime));
song.addEventListener("ended", () => {
    localStorage.setItem("musicPlaying", "no");
    localStorage.setItem("musicTime", 0);
});
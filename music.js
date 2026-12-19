const song = new Audio("audio/BAREFOOT IN THE PARK.mp3");

if (localStorage.getItem("musicPlaying") === "yes") {
    song.currentTime = Number(localStorage.getItem("musicTime")) || 0;
    song.play().catch(showPrompt);
}

function showPrompt() {
    const bar = document.createElement("div");
    bar.textContent = "♪ Autoplay Blocked Music, Click anywhere to continue the music";
    bar.style.cssText = "position:fixed; bottom:20px; left:50%; transform:translateX(-50%); padding:8px 18px; background:rgba(0,0,0,0.55); color:white; font-weight:bold; border-radius:20px; pointer-events:none; z-index:10;";
    document.body.appendChild(bar);

    function resume() {
        song.play().then(() => {
            bar.remove();
            document.removeEventListener("click", resume);
            document.removeEventListener("keydown", resume);
            document.removeEventListener("touchend", resume);
        }).catch(() => {});
    }

    document.addEventListener("click", resume);
    document.addEventListener("keydown", resume);
    document.addEventListener("touchend", resume);
}

song.addEventListener("timeupdate", () => localStorage.setItem("musicTime", song.currentTime));
song.addEventListener("ended", () => {
    localStorage.setItem("musicPlaying", "no");
    localStorage.setItem("musicTime", 0);
});
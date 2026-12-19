// ===== MUSIC =====
// One shared audio object for the whole site.
// Index has the player frames. Other pages just load this file and the music carries on.
//
// TO ADD A SONG: copy a <div class="player" data-song="..."> block in index.html,
// then change the data-song file path and the title. Nothing needs changing in here.
//
// The browser remembers 3 things between pages:
//   musicSong    = which song file is loaded
//   musicTime    = how far into it we are (seconds)
//   musicPlaying = "yes" or "no"
 
const audio = new Audio();
 
let currentSong = localStorage.getItem("musicSong");
 
 
// ----- helpers -----
 
function setPlaying(yes) {
    localStorage.setItem("musicPlaying", yes ? "yes" : "no");
}
 
function playSong(file) {
    // Different song? Load it from the start. Same song? Carry on where it was.
    if (currentSong !== file) {
        currentSong = file;
        audio.src = file;
        localStorage.setItem("musicSong", file);
        localStorage.setItem("musicTime", 0);
    }
    setPlaying(true);
    audio.play().catch(() => {
        setPlaying(false);
        updateButtons();
    });
}
 
function pauseSong() {
    audio.pause();
    setPlaying(false);
}
 
function stopSong() {
    audio.pause();
    audio.currentTime = 0;
    setPlaying(false);
    localStorage.setItem("musicTime", 0);
}
 
// Make every player's button say Play or Pause to match what is really happening
function updateButtons() {
    document.querySelectorAll(".player").forEach(player => {
        const isPlaying = player.dataset.song === currentSong && !audio.paused;
        player.querySelector(".play-btn").textContent = isPlaying ? "❚❚ Pause" : "▶ Play";
    });
}
 
 
// ----- keep the saved state up to date -----
 
audio.addEventListener("timeupdate", () => {
    if (!audio.paused) localStorage.setItem("musicTime", audio.currentTime);
});
 
audio.addEventListener("ended", () => {
    setPlaying(false);
    localStorage.setItem("musicTime", 0);
    updateButtons();
});
 
audio.addEventListener("play", updateButtons);
audio.addEventListener("pause", updateButtons);
 
 
// ----- connect the buttons (only on pages that have players) -----
 
document.querySelectorAll(".player").forEach(player => {
    const file = player.dataset.song;
 
    player.querySelector(".play-btn").onclick = () => {
        if (currentSong === file && !audio.paused) {
            pauseSong();
        } else {
            playSong(file);
        }
    };
 
    player.querySelector(".stop-btn").onclick = () => {
        if (currentSong === file) stopSong();
    };
});
 
 
// ----- message shown if the browser blocks the music from restarting -----
 
function showPrompt() {
    if (document.getElementById("musicPrompt")) return;
 
    // Index has its own spot so it doesn't sit on top of the watermark
    const top = document.querySelector(".player") ? "50px" : "20px";
 
    const bar = document.createElement("div");
    bar.id = "musicPrompt";
    bar.textContent = "♪ Autoplay Blocked Music, Click anywhere to continue the music";
    bar.style.cssText = "position:fixed; top:" + top + "; left:50%; transform:translateX(-50%); padding:8px 18px; background:rgba(0,0,0,0.55); color:white; font-weight:bold; border-radius:20px; pointer-events:none; z-index:10;";
    document.body.appendChild(bar);
 
    function done() {
        bar.remove();
        document.removeEventListener("click", resume);
        document.removeEventListener("keydown", resume);
        document.removeEventListener("touchend", resume);
    }
 
    function resume(e) {
        // Clicking a player's own buttons does its own thing
        if (e.target.closest && e.target.closest(".player")) {
            done();
            return;
        }
        audio.play().then(done).catch(() => {});
    }
 
    document.addEventListener("click", resume);
    document.addEventListener("keydown", resume);
    document.addEventListener("touchend", resume);
}
 
 
// ----- when a page loads, pick up where the last page left off -----
 
if (currentSong) {
    audio.src = currentSong;
    audio.currentTime = Number(localStorage.getItem("musicTime")) || 0;
 
    if (localStorage.getItem("musicPlaying") === "yes") {
        audio.play().catch(showPrompt);
    }
}
 
updateButtons();
 
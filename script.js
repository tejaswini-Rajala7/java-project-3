const songs = [
    { name: "Song 1", src: "songs/song1.mp3" },
    { name: "Song 2", src: "songs/song2.mp3" }
];

let songIndex = 0;
const audio = document.getElementById("audio");
const songTitle = document.getElementById("songTitle");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

loadSong(songs[songIndex]);

function loadSong(song) {
    songTitle.innerText = song.name;
    audio.src = song.src;
}

function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
    }
}

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.innerText = "⏸";
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.innerText = "⏸";
}

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

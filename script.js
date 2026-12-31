
let songs = [
    {
        name: "Song 1",
        artist: "Artist 1",
        file: "song1.mp3"
    },
    {
        name: "Song 2",
        artist: "Artist 2",
        file: "song2.mp3"
    },
    {
        name: "Song 3",
        artist: "Artist 3",
        file: "song3.mp3"
    }
];

let currentSong = 0;

let audio = document.getElementById("audio");

function loadSong(index) {
    currentSong = index;

    document.getElementById("songName").innerText =
        songs[index].name;

    document.getElementById("artist").innerText =
        songs[index].artist;

    audio.src = songs[index].file;
}

function playPause() {
    let btn = document.getElementById("playBtn");

    if (audio.paused) {
        audio.play();
        btn.innerText = "⏸";
    } else {
        audio.pause();
        btn.innerText = "▶";
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    document.getElementById("playBtn").innerText = "⏸";
}

function previousSong() {
    currentSong =
        (currentSong - 1 + songs.length) % songs.length;

    loadSong(currentSong);
    audio.play();
    document.getElementById("playBtn").innerText = "⏸";
}

function selectSong(index) {
    loadSong(index);
    audio.play();
    document.getElementById("playBtn").innerText = "⏸";
}

function searchSong() {
    let search = document.getElementById("search")
        .value.toLowerCase();

    let playlist = document.querySelectorAll(".song");

    playlist.forEach((song, index) => {
        song.style.display =
            songs[index].name.toLowerCase().includes(search) ||
            songs[index].artist.toLowerCase().includes(search)
            ? "block" : "none";
    });
}

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        document.getElementById("progress").value =
            (audio.currentTime / audio.duration) * 100;
    }
});

document.getElementById("progress")
    .addEventListener("input", function() {
        if (audio.duration) {
            audio.currentTime =
                (this.value / 100) * audio.duration;
        }
    });

audio.addEventListener("ended", nextSong);

loadSong(0);

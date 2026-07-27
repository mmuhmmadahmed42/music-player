// ================================
// Get HTML Elements
// ================================
const audio = document.getElementById("audio");
audio.preload = "auto";
const cover = document.getElementById("cover");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const stopBtn = document.getElementById("stop");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const songFile = document.getElementById("song-file");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");


// ====================================
// Songs Array
// ====================================

const songs = [

    {
        title: "Vassta",
        artist: "Unknown",
        src: "songs/vassta.mp3",
        cover: "images/cover1.svg"
    },

    {
        title: "Dildia Gallan",
        artist: "Atif Aslam",
        src: "songs/dildia.mp3",
        cover: "images/cover1.svg"
    },

    {
        title: "Nfak",
        artist: "Nusrat Fateh Ali Khan",
        src: "songs/nfak.mp3",
        cover: "images/cover1.svg"
    }

];


// ====================================
// Current Song
// ====================================

let songIndex = 0;
let playRequested = false;


// ====================================
// Load Song
// ====================================

function loadSong(index, shouldPlay = false) {

    playRequested = shouldPlay;

    audio.pause();
    audio.currentTime = 0;
    audio.src = songs[index].src;
    audio.load();
    audio.volume = Number(volume.value);

    title.innerText = songs[index].title;

    artist.innerText = songs[index].artist;

    cover.src = songs[index].cover;

    highlightSong();

    if (shouldPlay) {

        audio.addEventListener("canplay", () => {

            if (playRequested) {

                playSong();

            }

        }, { once: true });

    }

}

loadSong(songIndex);


// ====================================
// Play Song
// ====================================

function playSong() {

    const playPromise = audio.play();

    if (playPromise) {

        playPromise.catch(() => {
            console.log("Playback start was blocked until the user interacts again.");
        });

    }

    playBtn.innerHTML = '<i class="fas fa-pause"></i>';

    cover.classList.add("playing");

}


// ====================================
// Pause Song
// ====================================

function pauseSong() {

    audio.pause();

    playBtn.innerHTML = '<i class="fas fa-play"></i>';

    cover.classList.remove("playing");

}

function stopSong() {

    audio.pause();
    audio.currentTime = 0;

    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    cover.classList.remove("playing");

}


// ====================================
// Play Button
// ====================================

playBtn.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    }
    else {

        pauseSong();

    }

});

stopBtn.addEventListener("click", stopSong);


// ====================================
// Next Song
// ====================================

function nextSong() {

    songIndex++;

    if (songIndex >= songs.length) {

        songIndex = 0;

    }

    loadSong(songIndex, true);

}

nextBtn.addEventListener("click", nextSong);


// ====================================
// Previous Song
// ====================================

function prevSong() {

    songIndex--;

    if (songIndex < 0) {

        songIndex = songs.length - 1;

    }

    loadSong(songIndex, true);

}

prevBtn.addEventListener("click", prevSong);


// ====================================
// Progress Bar
// ====================================

audio.addEventListener("timeupdate", () => {

    if (!audio.duration || isNaN(audio.duration)) {
        progress.value = 0;
        currentTime.innerText = formatTime(audio.currentTime);
        duration.innerText = "00:00";
        return;
    }

    const percent = (audio.currentTime / audio.duration) * 100;

    progress.value = percent || 0;

    currentTime.innerText = formatTime(audio.currentTime);

    duration.innerText = formatTime(audio.duration);

});


// ====================================
// Change Progress
// ====================================

progress.addEventListener("input", () => {

    audio.currentTime = (progress.value / 100) * audio.duration;

});


// ====================================
// Volume
// ====================================

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

songFile.addEventListener("change", () => {

    const file = songFile.files[0];

    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    const songName = file.name.replace(/\.[^/.]+$/, "") || "My Song";

    songs[songIndex] = {
        title: songName,
        artist: "Local File",
        src: fileUrl,
        cover: "images/cover1.svg"
    };

    renderPlaylist();
    loadSong(songIndex, true);
    songFile.value = "";

});


// ====================================
// Song End
// ====================================

audio.addEventListener("ended", () => {

    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    cover.classList.remove("playing");

});


// ====================================
// Time Format
// ====================================

function formatTime(time) {

    if (isNaN(time)) return "00:00";

    let minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    if (seconds < 10) {

        seconds = "0" + seconds;

    }

    return minutes + ":" + seconds;

}


// ====================================
// Playlist
// ====================================

function renderPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.innerHTML = `${song.title}<br><small>${song.artist}</small>`;

        li.addEventListener("click", () => {

            songIndex = index;

            loadSong(songIndex, true);

        });

        playlist.appendChild(li);

    });

}

renderPlaylist();

function updateSong(index, newTitle, newArtist, newSrc = songs[index].src, newCover = songs[index].cover) {

    songs[index] = {
        title: newTitle,
        artist: newArtist,
        src: newSrc,
        cover: newCover
    };

    renderPlaylist();
    loadSong(index);

}


// ====================================
// Highlight Current Song
// ====================================

function highlightSong() {

    const items = document.querySelectorAll("#playlist li");

    items.forEach(item => {

        item.classList.remove("active");

    });

    if (items[songIndex]) {

        items[songIndex].classList.add("active");

    }

}
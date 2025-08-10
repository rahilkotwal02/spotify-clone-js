console.log('Lets write JavaScript');
let currentSong = new Audio();
let songs;
let originalSongs;
let currFolder;
let isShuffle = false;
let repeatMode = 'none';

function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
}

function renderPlaylist(playlist) {
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songUL.innerHTML = "";
    for (const song of playlist) {
        songUL.innerHTML += `<li><img class="invert" width="34" src="img/music.svg" alt=""><div class="info"><div>${song.title}</div><div>${song.artist}</div></div><div class="playnow"><span>Play Now</span><img class="invert" src="img/play.svg" alt=""></div></li>`;
    }
    Array.from(songUL.getElementsByTagName("li")).forEach((e, index) => {
        e.addEventListener("click", () => playMusic(songs[index]));
    });
}

async function getSongs(folder) {
    currFolder = folder;
    document.querySelector(".songList").getElementsByTagName("ul")[0].innerHTML = "<li>Loading...</li>";
    try {
        let response = await fetch(`/${folder}/info.json`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        let data = await response.json();
        songs = data.songs;
        originalSongs = [...songs];
        renderPlaylist(songs);
    } catch (error) {
        console.error("Failed to fetch songs:", error);
    }
    return songs;
}

const playMusic = (track, pause = false) => {
    currentSong.src = `/${currFolder}/${track.fileName}`;
    if (!pause) {
        currentSong.play();
        play.querySelector("img").src = "img/pause.svg";
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track.title);
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
    updatePlayingClass(track.fileName);
}

function updatePlayingClass(fileName) {
    const songListItems = document.querySelector(".songList").getElementsByTagName("li");
    if (!songs) return;
    Array.from(songListItems).forEach((li, index) => {
        li.classList.toggle("playing", songs[index] && songs[index].fileName === fileName);
    });
}

async function displayAlbums() {
    try {
        let response = await fetch(`/songs/playlists.json`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        let playlists = await response.json();
        let cardContainer = document.querySelector(".cardContainer");
        for (const playlist of playlists) {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.folder = playlist.folder;
            card.innerHTML = `<div class="play"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5" stroke-linejoin="round" /></svg></div><img src="/songs/${playlist.folder}/cover.jpg" alt="${playlist.title} Album Cover"><h2>${playlist.title}</h2><p>${playlist.description}</p>`;
            cardContainer.appendChild(card);
        }
        const cards = document.getElementsByClassName("card");
        Array.from(cards).forEach(card => {
            card.addEventListener("click", async (e) => {
                Array.from(cards).forEach(c => c.classList.remove("active"));
                card.classList.add("active");
                await getSongs(`songs/${card.dataset.folder}`);
                if (e.target.closest(".play")) {
                    if (songs && songs.length > 0) playMusic(songs[0]);
                }
            });
        });
    } catch (error) {
        console.error("Could not display albums:", error);
    }
}

async function main() {
    await getSongs("songs/ncs");
    if (songs && songs.length > 0) playMusic(songs[0], true);
    await displayAlbums();

    // --- NEW: Dropdown Menu Logic ---
    const profileButton = document.getElementById("profileButton");
    const profileDropdown = document.getElementById("profileDropdown");
    
    if(profileButton){
        profileButton.addEventListener("click", () => {
            profileDropdown.classList.toggle("hidden");
        });
    }

    // Hide dropdown if clicked outside
    document.addEventListener("click", (e) => {
        if (!profileButton.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.add("hidden");
        }
    });

    // Determine view based on a dummy parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('loggedin') === 'true') {
        document.getElementById("authButtons").classList.add("hidden");
        document.getElementById("userProfile").classList.remove("hidden");
    }
    // --- END NEW ---

    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.getElementsByClassName("card");
        let resultsFound = false;
        Array.from(cards).forEach(card => {
            const title = card.querySelector("h2").innerText.toLowerCase();
            const isVisible = title.includes(searchTerm);
            card.classList.toggle("hidden", !isVisible);
            if (isVisible) resultsFound = true;
        });
        document.getElementById("noResultsMessage").classList.toggle("hidden", resultsFound);
    });

    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            play.querySelector("img").src = "img/pause.svg";
        } else {
            currentSong.pause();
            play.querySelector("img").src = "img/play.svg";
        }
    });

    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration || 0)}`;
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width);
        document.querySelector(".circle").style.left = percent * 100 + "%";
        currentSong.currentTime = currentSong.duration * percent;
    });

    document.querySelector(".hamburger").addEventListener("click", () => document.querySelector(".left").style.left = "0");
    document.querySelector(".close").addEventListener("click", () => document.querySelector(".left").style.left = "-120%");

    const getCurrentSongIndex = () => !songs ? -1 : songs.findIndex(song => currentSong.src.endsWith(`/${song.fileName}`));
    
    previous.addEventListener("click", () => {
        let index = getCurrentSongIndex();
        if (index > 0) playMusic(songs[index - 1]);
    });
    
    next.addEventListener("click", () => {
        let index = getCurrentSongIndex();
        if (songs && (index + 1) < songs.length) playMusic(songs[index + 1]);
    });

    currentSong.addEventListener("ended", () => {
        let index = getCurrentSongIndex();
        if (repeatMode === 'one') {
            playMusic(songs[index]);
        } else if (index < songs.length - 1) {
            playMusic(songs[index + 1]);
        } else if (repeatMode === 'all' && index === songs.length - 1) {
            playMusic(songs[0]);
        }
    });

    document.querySelector(".range input").addEventListener("change", (e) => {
        currentSong.volume = parseInt(e.target.value) / 100;
        if (currentSong.volume > 0) document.querySelector(".volume>button>img").src = "img/volume.svg";
    });
    
    document.querySelector(".volume>button").addEventListener("click", () => {
        const volumeImg = document.querySelector(".volume>button>img");
        const volumeInput = document.querySelector(".range input");
        if (volumeImg.src.includes("volume.svg")) {
            volumeImg.src = "img/mute.svg";
            currentSong.volume = 0;
            volumeInput.value = 0;
        } else {
            volumeImg.src = "img/volume.svg";
            currentSong.volume = 0.10;
            volumeInput.value = 10;
        }
    });

    document.getElementById("shuffle").addEventListener("click", (e) => {
        isShuffle = !isShuffle;
        e.currentTarget.classList.toggle("active", isShuffle);
        songs = isShuffle ? shuffle([...originalSongs]) : [...originalSongs];
        renderPlaylist(songs);
    });

    document.getElementById("repeat").addEventListener("click", (e) => {
        if (repeatMode === 'none') {
            repeatMode = 'all';
            e.currentTarget.classList.add("active");
        } else if (repeatMode === 'all') {
            repeatMode = 'one';
        } else {
            repeatMode = 'none';
            e.currentTarget.classList.remove("active");
        }
    });
}

main();
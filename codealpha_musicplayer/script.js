let playpauseBtn = document.querySelector(".playpause-track");
let musicName = document.querySelector(".music-name");
let musicArtist = document.querySelector(".music-artist");
let trackArt = document.querySelector(".track-art");
let seekSlider = document.querySelector(".seek_slider");
let volumeSlider = document.querySelector(".volume_slider");
let currentTime = document.querySelector(".current-time");
let totalDuration = document.querySelector(".total-duration");
let nowPlaying = document.querySelector(".now-playing");
let playlist = document.querySelector(".playlist");


let currentTrack = new Audio();


let trackList = [
{
    name: "Nachte Milenge Hanumana",
    artist: "Maya Upadhay",
    image: "images/cover1.jpg",
    path: "songs/song1.mp3",
    bgColor: "#F4A300",
    cardColor: "#E8A63A",
    btnColor: "#8B0000"
},
{
    name: "Radha Gori Gori",
    artist: "Indresh upadhyay",
    image: "images/cover2.png",
    path: "songs/song2.mp3",
    bgColor: "#FF6B6B",      
    cardColor: "#FF8787",
    btnColor: "#C92A2A"
},
{
    name: "Shri Krishna Govind Hare Murari",
    artist: "Jubin Nautiyal",
    image: "images/cover3.jpg",
    path: "songs/song3.mp3",
    bgColor: "#4C6EF5",      
    cardColor: "#748FFC",
    btnColor: "#364FC7"
}
];

let player = document.querySelector(".music-player");

let trackIndex = 0;
let isPlaying = false;
let updateTimer;

function loadTrack(index){

    clearInterval(updateTimer);

    currentTrack.src = trackList[index].path;
    currentTrack.load();

    musicName.textContent = trackList[index].name;
    musicArtist.textContent = trackList[index].artist;

    trackArt.style.backgroundImage =
    "url('" + trackList[index].image + "')";

    nowPlaying.textContent =
    " 🎵 PLAYING " + (index + 1) + " OF " + trackList.length;

    updateTimer = setInterval(seekUpdate, 1000);

    currentTrack.addEventListener("ended", nextTrack);
    document.body.style.background =trackList[index].bgColor;

    player.style.background =trackList[index].cardColor;

    document.querySelector(".playpause-track").style.background =
    trackList[index].btnColor;

    let items = document.querySelectorAll(".playlist li");

    items.forEach(item=>{
        item.classList.remove("active");
    });

    if(items[index]){
        items[index].classList.add("active");
    }
}

function playTrack(){

    currentTrack.play();
    isPlaying = true;

    playpauseBtn.innerHTML =
    '<i class="fas fa-pause"></i>';
    
}

function pauseTrack(){

    currentTrack.pause();
    isPlaying = false;

    playpauseBtn.innerHTML =
    '<i class="fas fa-play"></i>';
}

function playpauseTrack(){

    if(isPlaying){
        pauseTrack();
    }
    else{
        playTrack();
    }
}

function nextTrack(){

    trackIndex++;

    if(trackIndex >= trackList.length){
        trackIndex = 0;
    }

    loadTrack(trackIndex);
    playTrack();
}

function prevTrack(){

    trackIndex--;

    if(trackIndex < 0){
        trackIndex = trackList.length - 1;
    }

    loadTrack(trackIndex);
    playTrack();
}

function setVolume(){

    currentTrack.volume =
    volumeSlider.value / 100;
}

function seekTo(){

    let seekPosition =
    currentTrack.duration *
    (seekSlider.value / 100);

    currentTrack.currentTime =
    seekPosition;
}

function seekUpdate(){

    if(!isNaN(currentTrack.duration)){

        let seekPosition =
        currentTrack.currentTime *
        (100 / currentTrack.duration);

        seekSlider.value = seekPosition;

        let currentMinutes =
        Math.floor(currentTrack.currentTime / 60);

        let currentSeconds =
        Math.floor(currentTrack.currentTime % 60);

        let durationMinutes =
        Math.floor(currentTrack.duration / 60);

        let durationSeconds =
        Math.floor(currentTrack.duration % 60);

        if(currentSeconds < 10){
            currentSeconds = "0" + currentSeconds;
        }

        if(durationSeconds < 10){
            durationSeconds = "0" + durationSeconds;
        }

        currentTime.textContent =
        currentMinutes + ":" + currentSeconds;

        totalDuration.textContent =
        durationMinutes + ":" + durationSeconds;
    }
}

function randomTrack(){

    trackIndex =
    Math.floor(Math.random() * trackList.length);

    loadTrack(trackIndex);
    playTrack();
}

function repeatTrack(){

    loadTrack(trackIndex);
    playTrack();
}

createPlaylist();
loadTrack(trackIndex);

function createPlaylist(){

    playlist.innerHTML = "";

    trackList.forEach((track,index)=>{

        let li = document.createElement("li");

        li.innerHTML =
        "🎵 " + track.name;

        li.addEventListener("click",function(){

            trackIndex = index;

            loadTrack(trackIndex);

            playTrack();
        });

        playlist.appendChild(li);
    });
}
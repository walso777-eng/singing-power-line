const birdsContainer = document.getElementById("birds");
const timeDisplay = document.getElementById("time");

let audioEnabled = false;
let previousHour = new Date().getHours();
let previousDate = new Date().toDateString();

const soundFiles = [];

for (let i = 1; i <= 12; i++) {
  let number = String(i).padStart(2, "0");
  soundFiles.push("sounds/bird-" + number + ".mp3");
}

const birdPositions = [
  { left: 10, top: 41 },
  { left: 25, top: 41.5 },
  { left: 42, top: 41 },
  { left: 60, top: 40 },
  { left: 78, top: 39 },
  { left: 83, top: 38.5 },

  { left: 15, top: 47 },
  { left: 35, top: 47 },
  { left: 55, top: 46 },
  { left: 68, top: 40 },
  { left: 4, top: 46.5 },
  { left: 48, top: 46.5 },

  { left: 6, top: 78 },
  { left: 30, top: 81 },
  { left: 50, top: 82.5 },
  { left: 70, top: 83.5 },
  { left: 86, top: 83.5 },
  { left: 23, top: 80 },

  { left: 15, top: 83.5 },
  { left: 36, top: 86 },
  { left: 55, top: 88.5 },
  { left: 63, top: 83 },
  { left: 81.5, top: 83.5 },
  { left: 45, top: 87 }
];

function enableAudio() {
  audioEnabled = true;
}

document.addEventListener("click", enableAudio, { once: true });
document.addEventListener("keydown", enableAudio, { once: true });

function playBirdSong(birdIndex) {
  if (!audioEnabled) return;

  const soundIndex = Math.floor(birdIndex / 2);

  const song = new Audio(soundFiles[soundIndex]);
  song.volume = 1;

  song.play().then(() => {
    console.log("Playing:", soundFiles[soundIndex]);
  }).catch(error => {
    console.log("Audio playback failed:", error);
  });

  setTimeout(() => {
    song.pause();
    song.currentTime = 0;
  }, 30000);
}

function createBirds(count) {
  birdsContainer.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const bird = document.createElement("div");
    const image = document.createElement("img");

    bird.className = "bird";

    image.src = "pigeon.png";
    image.alt = "Pigeon";

    bird.appendChild(image);

    const position = birdPositions[i];

    bird.style.left = position.left + "%";
    bird.style.top = position.top + "%";

    birdsContainer.appendChild(bird);
  }
}

function updateTime() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentDate = now.toDateString();

  timeDisplay.textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });

if (currentHour === 0) {
  createBirds(0);
} else {
  createBirds(currentHour);
}

  if (currentHour !== previousHour || currentDate !== previousDate) {

if (currentHour === 0) {
  createBirds(0);
} else {
  playBirdSong(currentHour - 1);
}

    previousHour = currentHour;
    previousDate = currentDate;
  }
}

document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    updateTime();
  }
});

updateTime();
setInterval(updateTime, 1000);
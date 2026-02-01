let timer = null;
let blinkTimer = null;

function setAlarm(decision) {
  let input = document.querySelector("#alarmSet");
  let userInput = parseInt(input.value);
  let timeLeft = document.querySelector("#timeRemaining");

  if (decision === "stop") {
    clearInterval(timer);
    clearInterval(blinkTimer);
    document.querySelector("body").classList.remove("active");
    return;
  }

  let minutes = Math.floor(userInput / 60);
  minutes = minutes.toString().padStart(2, "0");
  let seconds = userInput % 60;
  seconds = seconds.toString().padStart(2, "0");
  timeLeft.innerHTML = `Time Remaining: ${minutes}:${seconds}`;

  timer = setInterval(() => {
    if (userInput === 0) {
      playAlarm();
      let seconds = userInput.toString().padStart(2, "0");
      timeLeft.innerHTML = `Time Remaining: 00:${seconds}`;
      clearInterval(timer);
      blinkTimer = setInterval(() => {
        document.body.classList.toggle("active");
      }, 1000);
      clearInterval(blinkTimer);
    }

    if (userInput > 0) {
      userInput--;
      let minutes = Math.floor(userInput / 60);
      minutes = minutes.toString().padStart(2, "0");
      let seconds = userInput % 60;
      seconds = seconds.toString().padStart(2, "0");
      timeLeft.innerHTML = `Time Remaining: ${minutes}:${seconds}`;
    }

    if (userInput < 0) {
      clearInterval(timer);
    }
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
    setAlarm("stop");
    return;
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;


let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");

const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const lapButton = document.getElementById("lap");

const laps = document.getElementById("laps");


function startTimer() {

    timer = setInterval(function () {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);
}


function updateDisplay() {

    let h = hours.toString().padStart(2, "0");
    let m = minutes.toString().padStart(2, "0");
    let s = seconds.toString().padStart(2, "0");

    display.textContent = `${h}:${m}:${s}`;
}


startButton.addEventListener("click", function () {

    if (timer === null) {
        startTimer();
    }

});


pauseButton.addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

});


resetButton.addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    laps.innerHTML = "";

});


lapButton.addEventListener("click", function () {

    const lapTime = document.createElement("li");

    lapTime.textContent =
        `${hours.toString().padStart(2, "0")}:` +
        `${minutes.toString().padStart(2, "0")}:` +
        `${seconds.toString().padStart(2, "0")}`;

    laps.appendChild(lapTime);

});


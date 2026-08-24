// ===============================
// Stopwatch Variables
// ===============================

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

let lapNumber = 0;


// ===============================
// Get HTML Elements
// ===============================

const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const millisecondsElement = document.getElementById("milliseconds");

const startButton = document.getElementById("startBtn");
const pauseButton = document.getElementById("pauseBtn");
const resetButton = document.getElementById("resetBtn");
const lapButton = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");


// ===============================
// Format Time
// ===============================

function formatTime(time) {

    return time < 10 ? "0" + time : time;

}


// ===============================
// Update Stopwatch Display
// ===============================

function updateDisplay() {

    let totalMilliseconds = elapsedTime;

    let hours = Math.floor(totalMilliseconds / (1000 * 60 * 60));

    let minutes = Math.floor(
        (totalMilliseconds % (1000 * 60 * 60))
        / (1000 * 60)
    );

    let seconds = Math.floor(
        (totalMilliseconds % (1000 * 60))
        / 1000
    );

    let milliseconds = Math.floor(
        (totalMilliseconds % 1000) / 10
    );


    hoursElement.textContent = formatTime(hours);

    minutesElement.textContent = formatTime(minutes);

    secondsElement.textContent = formatTime(seconds);

    millisecondsElement.textContent =
        formatTime(milliseconds);

}


// ===============================
// Start Stopwatch
// ===============================

function startStopwatch() {

    if (timerInterval !== null) {
        return;
    }

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(function () {

        elapsedTime = Date.now() - startTime;

        updateDisplay();

    }, 10);

}


// ===============================
// Pause Stopwatch
// ===============================

function pauseStopwatch() {

    clearInterval(timerInterval);

    timerInterval = null;

}


// ===============================
// Reset Stopwatch
// ===============================

function resetStopwatch() {

    clearInterval(timerInterval);

    timerInterval = null;

    startTime = 0;

    elapsedTime = 0;

    lapNumber = 0;

    updateDisplay();

    lapList.innerHTML = "";

}


// ===============================
// Lap Function
// ===============================

function recordLap() {

    if (elapsedTime === 0) {

        alert("Start the stopwatch before recording a lap.");

        return;
    }


    lapNumber++;


    let totalMilliseconds = elapsedTime;

    let hours = Math.floor(
        totalMilliseconds / (1000 * 60 * 60)
    );

    let minutes = Math.floor(
        (totalMilliseconds % (1000 * 60 * 60))
        / (1000 * 60)
    );

    let seconds = Math.floor(
        (totalMilliseconds % (1000 * 60))
        / 1000
    );

    let milliseconds = Math.floor(
        (totalMilliseconds % 1000) / 10
    );


    let lapTime =
        `${formatTime(hours)}:` +
        `${formatTime(minutes)}:` +
        `${formatTime(seconds)}:` +
        `${formatTime(milliseconds)}`;


    const listItem = document.createElement("li");


    listItem.innerHTML = `
        <span class="lap-number">
            Lap ${lapNumber}
        </span>

        <span class="lap-time">
            ${lapTime}
        </span>
    `;


    lapList.prepend(listItem);

}


// ===============================
// Button Events
// ===============================

startButton.addEventListener(
    "click",
    startStopwatch
);

pauseButton.addEventListener(
    "click",
    pauseStopwatch
);

resetButton.addEventListener(
    "click",
    resetStopwatch
);

lapButton.addEventListener(
    "click",
    recordLap
);


// ===============================
// Initial Display
// ===============================

updateDisplay();
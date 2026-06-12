let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay() {

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");
    let ms = String(milliseconds).padStart(2, "0");

    display.innerText = `${h}:${m}:${s}:${ms}`;
}

function stopwatch() {

    milliseconds++;

    if (milliseconds == 100) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("start").addEventListener("click", () => {

    if (timer !== null) return;

    timer = setInterval(stopwatch, 10);
});

document.getElementById("pause").addEventListener("click", () => {

    clearInterval(timer);
    timer = null;
});

document.getElementById("reset").addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {

    let li = document.createElement("li");
    li.innerText = display.innerText;
    laps.appendChild(li);
});
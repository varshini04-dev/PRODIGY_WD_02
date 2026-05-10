let timerInterval;
let startTime;
let running = false;
let lapCount = 1;

const display = document.getElementById('display');
const startButton = document.getElementById('start');
const pauseButton = document.getElementById('pause');
const resetButton = document.getElementById('reset');
const lapButton = document.getElementById('lap');
const lapTimesList = document.getElementById('lap-times');

function startTimer() {
  if (running) return; // prevent multiple intervals

  startTime = Date.now() - (display.dataset.elapsed || 0);
  timerInterval = setInterval(updateDisplay, 100); // smoother update
  running = true;
}

function pauseTimer() {
  clearInterval(timerInterval);
  running = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  display.textContent = '00:00:00';
  display.dataset.elapsed = 0;
  lapTimesList.innerHTML = '';
  running = false;
  lapCount = 1;
}

function updateDisplay() {
  const elapsed = Date.now() - startTime;
  const formattedTime = new Date(elapsed).toISOString().substr(11, 8);
  display.textContent = formattedTime;
  display.dataset.elapsed = elapsed;
}

function recordLap() {
  if (running) {
    const lapItem = document.createElement('li');
    lapItem.textContent = `Lap ${lapCount++}: ${display.textContent}`;
    lapTimesList.appendChild(lapItem);
  }
}

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);
lapButton.addEventListener('click', recordLap);
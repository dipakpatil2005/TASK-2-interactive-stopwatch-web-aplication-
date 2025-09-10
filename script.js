document.addEventListener('DOMContentLoaded', () => {
    const timeDisplay = document.getElementById('time-display');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const lapBtn = document.getElementById('lap-btn');
    const lapsList = document.getElementById('laps-list');

    let startTime = 0;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;
    let lapCounter = 1;

    function formatTime(time) {
        const date = new Date(time);
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        const seconds = String(date.getUTCSeconds()).padStart(2, '0');
        const milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0');
        return `${minutes}:${seconds}.${milliseconds}`;
    }

    function updateTime() {
        const currentTime = Date.now();
        elapsedTime = currentTime - startTime;
        timeDisplay.textContent = formatTime(elapsedTime);
    }

    function startTimer() {
        if (!isRunning) {
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(updateTime, 10);
            isRunning = true;
            
            // Update button visibility and states
            startBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-block';
            resetBtn.disabled = false;
            lapBtn.disabled = false;
        }
    }

    function pauseTimer() {
        if (isRunning) {
            clearInterval(timerInterval);
            isRunning = false;

            // Update button visibility
            pauseBtn.style.display = 'none';
            startBtn.style.display = 'inline-block';
            startBtn.textContent = 'Resume'; // Change text to "Resume"
        }
    }

    function resetTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        timeDisplay.textContent = '00:00:00.000';
        lapCounter = 1;
        lapsList.innerHTML = '';
        
        // Reset button states
        startBtn.textContent = 'Start';
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
        resetBtn.disabled = true;
        lapBtn.disabled = true;
    }

    function recordLap() {
        if (isRunning) {
            const lapTime = formatTime(elapsedTime);
            const li = document.createElement('li');
            li.innerHTML = `<span class="lap-number">Lap ${lapCounter}</span><span>${lapTime}</span>`;
            lapsList.prepend(li); // Add new laps to the top
            lapCounter++;
        }
    }

    // Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
    lapBtn.addEventListener('click', recordLap);
});
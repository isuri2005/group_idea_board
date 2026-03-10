// Pomodoro Timer Logic [cite: 23]
let timer;
let timeLeft = 25 * 60; // 25 minutes [cite: 26]

const startBtn = document.getElementById('startBtn');
const timerDisplay = document.getElementById('timer');

startBtn.addEventListener('click', () => {
    clearInterval(timer); // Start ක්ලික් කළ විට ටයිමරය වේගවත් වීම වළක්වයි [cite: 83]
    timer = setInterval(() => {
        timeLeft--;
        let mins = Math.floor(timeLeft / 60);
        let secs = timeLeft % 60;
        timerDisplay.innerHTML = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("Study session finished!"); // Bell/Notification [cite: 30]
        }
    }, 1000);
});

// Reset Button [cite: 29]
document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timer);
    timeLeft = 25 * 60;
    timerDisplay.innerHTML = "25:00";
});

// Dark Mode Toggle [cite: 33]
document.getElementById('darkModeToggle').addEventListener('change', function() {
    document.body.classList.toggle('dark-mode');
});
// Simple 100 Days of Code Tracker
const MAX_DAYS = 100;
let data = JSON.parse(localStorage.getItem('codeTracker')) || { day: 1, logs: [] };

const dayEl = document.getElementById('day');
const percentEl = document.getElementById('percent');
const barEl = document.getElementById('bar');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const resetBtn = document.getElementById('reset');
const addLogBtn = document.getElementById('addLog');
const logInput = document.getElementById('logInput');
const logList = document.getElementById('logList');

function render() {
    // clamp day between 1 and 100
    if (data.day < 1) data.day = 1;
    if (data.day > MAX_DAYS) data.day = MAX_DAYS;

    dayEl.textContent = data.day;
    const percent = Math.round((data.day / MAX_DAYS) * 100);
    percentEl.textContent = percent + '%';
    barEl.style.width = percent + '%';

    logList.innerHTML = data.logs
        .map(log => `<li><strong>Day ${log.day}:</strong> ${log.text}</li>`)
        .reverse()
        .join('');

    localStorage.setItem('codeTracker', JSON.stringify(data));
}

nextBtn.addEventListener('click', () => {
    data.day++;
    render();
});

prevBtn.addEventListener('click', () => {
    data.day--;
    render();
});

resetBtn.addEventListener('click', () => {
    if (confirm('Reset your progress?')) {
        data = { day: 1, logs: [] };
        render();
    }
});

addLogBtn.addEventListener('click', () => {
    const text = logInput.value.trim();
    if (!text) return alert('Please write something first!');
    data.logs.push({ day: data.day, text });
    logInput.value = '';
    render();
});

// Initial render
render();

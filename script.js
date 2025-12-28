let current = '0';
let previous = '';
let op = null;

const curDisp = document.getElementById('current-operand');
const preDisp = document.getElementById('previous-operand');

function updateDisplay() {
    curDisp.innerText = current;
    preDisp.innerText = op ? `${previous} ${op}` : '';
}

function appendNumber(n) {
    if (n === '.' && current.includes('.')) return;
    current = current === '0' ? n : current + n;
    updateDisplay();
}

function chooseOperation(operation) {
    if (current === '') return;
    if (previous !== '') compute();
    op = operation;
    previous = current;
    current = '';
    updateDisplay();
}

function compute() {
    let res;
    const p = parseFloat(previous);
    const c = parseFloat(current);
    if (isNaN(p) || isNaN(c)) return;

    switch (op) {
        case '+': res = p + c; break;
        case '-': res = p - c; break;
        case '×': res = p * c; break;
        case '÷': res = p / c; break;
        default: return;
    }
    
    current = res.toString();
    op = null;
    previous = '';
    updateDisplay();
}

function clearDisplay() {
    current = '0';
    previous = '';
    op = null;
    updateDisplay();
}

function deleteNumber() {
    current = current.slice(0, -1) || '0';
    updateDisplay();
}

// --- Background Interactive Parallax ---
document.addEventListener('mousemove', (e) => {
    const symbols = document.querySelectorAll('.symbol');
    const x = (window.innerWidth / 2 - e.clientX) / 20;
    const y = (window.innerHeight / 2 - e.clientY) / 20;
    
    symbols.forEach((s, i) => {
        // Higher index symbols move more for a depth effect
        const depth = (i + 1) * 0.4;
        s.style.transform = `translate(${x * depth}px, ${y * depth}px) rotate(${x}deg)`;
    });
});
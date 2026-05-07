const display = document.getElementById('display');

function appendNumber(num) {
    if (display.value === '0') {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(operator) {
    const lastChar = display.value[display.value.length - 1];
    
    // Prevent multiple operators in a row (except for negative numbers)
    if (['+', '-', '*', '/'].includes(lastChar)) {
        return;
    }
    
    // Prevent multiple decimal points
    if (operator === '.') {
        const lastOperatorIndex = Math.max(
            display.value.lastIndexOf('+'),
            display.value.lastIndexOf('-'),
            display.value.lastIndexOf('*'),
            display.value.lastIndexOf('/')
        );
        const currentNumber = display.value.substring(lastOperatorIndex + 1);
        if (currentNumber.includes('.')) {
            return;
        }
    }
    
    display.value += operator;
}

function clearDisplay() {
    display.value = '0';
}

function deleteLastChar() {
    if (display.value.length === 1) {
        display.value = '0';
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    try {
        const result = eval(display.value);
        
        // Check if result is a valid number
        if (isFinite(result)) {
            display.value = Math.round(result * 100000000) / 100000000; // Round to avoid floating point errors
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Allow keyboard input
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        e.preventDefault();
        appendOperator(key);
    } else if (key === '.') {
        e.preventDefault();
        appendOperator('.');
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
    } else if (key.toLowerCase() === 'c') {
        e.preventDefault();
        clearDisplay();
    }
});
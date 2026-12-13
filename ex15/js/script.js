const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keypadEl = document.getElementById('keypad');

let currentExpression = '';
let isEvaluated = false;

const OPERATORS = ['+', '−', '×', '÷'];

function formatDisplayExpression(expr) {
    return expr.replace(/([+−×÷])/g, ' $1 ').replace(/\s+/g, ' ').trim();
}

function updateDisplay(resultText) {
    expressionEl.textContent = currentExpression ? formatDisplayExpression(currentExpression) : '\u00A0';
    if (resultText !== undefined) {
        resultEl.textContent = resultText;
    }
}

function formatNumber(num) {
    if (!Number.isFinite(num)) {
        throw new Error('Math Error');
    }
    const rounded = Math.round(num * 1e10) / 1e10;
    return String(rounded);
}

// Tokenize expression safely (no eval / Function)
function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];

        if (ch === ' ') {
            i++;
            continue;
        }

        if ((ch >= '0' && ch <= '9') || ch === '.') {
            let numStr = '';
            let dotCount = 0;

            while (i < expr.length && ((expr[i] >= '0' && expr[i] <= '9') || expr[i] === '.')) {
                if (expr[i] === '.') {
                    dotCount++;
                    if (dotCount > 1) {
                        throw new Error('Invalid number');
                    }
                }
                numStr += expr[i];
                i++;
            }

            if (numStr === '.') {
                throw new Error('Invalid number');
            }
            tokens.push({ type: 'number', value: parseFloat(numStr) });
            continue;
        }

        if (ch === '+' || ch === '−' || ch === '-' || ch === '×' || ch === '*' || ch === '÷' || ch === '/' || ch === '%') {
            const normalized = ch === '−' ? '-' : ch === '×' ? '*' : ch === '÷' ? '/' : ch;
            tokens.push({ type: 'operator', value: normalized });
            i++;
            continue;
        }

        if (ch === '(' || ch === ')') {
            tokens.push({ type: 'paren', value: ch });
            i++;
            continue;
        }

        throw new Error('Invalid character');
    }

    return tokens;
}


function evaluateExpression(expr) {
    const tokens = tokenize(expr);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        return tokens[pos++];
    }

    function parseExpr() {
        let left = parseTerm();
        while (peek() && peek().type === 'operator' && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const right = parseTerm();
            left = op === '+' ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseFactor();
        while (peek()) {
            if (peek().type === 'operator' && (peek().value === '*' || peek().value === '/')) {
                const op = consume().value;
                const right = parseFactor();
                if (op === '/') {
                    if (right === 0) {
                        throw new Error('Division by zero');
                    }
                    left = left / right;
                } else {
                    left = left * right;
                }
            } else if (peek().type === 'paren' && peek().value === '(') {
                left = left * parseFactor();
            } else {
                break;
            }
        }
        return left;
    }

    function parseFactor() {
        if (peek() && peek().type === 'operator' && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const val = parseFactor();
            return op === '-' ? -val : val;
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let val = parsePrimary();
        while (peek() && peek().type === 'operator' && peek().value === '%') {
            consume();
            val = val / 100;
        }
        return val;
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error('Unexpected end');
        }

        if (token.type === 'number') {
            consume();
            return token.value;
        }

        if (token.type === 'paren' && token.value === '(') {
            consume();
            const val = parseExpr();
            if (!peek() || peek().type !== 'paren' || peek().value !== ')') {
                throw new Error('Mismatched parentheses');
            }
            consume();
            return val;
        }

        throw new Error('Unexpected token');
    }

    const result = parseExpr();
    if (pos < tokens.length) {
        throw new Error('Unexpected token');
    }
    return result;
}

function handleClear() {
    currentExpression = '';
    isEvaluated = false;
    updateDisplay('0');
}

function handleBackspace() {
    if (isEvaluated) {
        handleClear();
        return;
    }
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay(currentExpression ? resultEl.textContent : '0');
}

function handleParenthesis() {
    if (isEvaluated) {
        currentExpression = '';
        isEvaluated = false;
    }

    const openCount = (currentExpression.match(/\(/g) || []).length;
    const closeCount = (currentExpression.match(/\)/g) || []).length;
    const lastChar = currentExpression.slice(-1);

    if (openCount > closeCount && lastChar && !OPERATORS.includes(lastChar) && lastChar !== '(') {
        currentExpression += ')';
    } else {
        currentExpression += '(';
    }

    updateDisplay();
}

function handleInput(value) {
    const isOperator = OPERATORS.includes(value);

    if (isEvaluated) {
        if (isOperator || value === '%') {
            currentExpression = resultEl.textContent === 'Lỗi' ? '' : resultEl.textContent;
        } else {
            currentExpression = '';
        }
        isEvaluated = false;
    }

    const lastChar = currentExpression.slice(-1);

    if (isOperator) {
        if (!currentExpression) {
            if (value === '−') {
                currentExpression = '−';
                updateDisplay();
            }
            return;
        }
        if (OPERATORS.includes(lastChar)) {
            currentExpression = currentExpression.slice(0, -1) + value;
            updateDisplay();
            return;
        }
    }

    if (value === '.') {
        const parts = currentExpression.split(/[+−×÷()%]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes('.')) {
            return;
        }
        if (!currentNumber) {
            currentExpression += '0';
        }
    }

    if (value === '%' && (!lastChar || OPERATORS.includes(lastChar) || lastChar === '(')) {
        return;
    }

    currentExpression += value;
    updateDisplay();
}

function handleEqual() {
    if (!currentExpression) {
        return;
    }

    try {
        const value = evaluateExpression(currentExpression);
        const formatted = formatNumber(value);
        updateDisplay(formatted);
        isEvaluated = true;
    } catch (error) {
        updateDisplay('Lỗi');
        isEvaluated = true;
    }
}

keypadEl.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === 'clear') {
        handleClear();
    } else if (action === 'paren') {
        handleParenthesis();
    } else if (action === 'equal') {
        handleEqual();
    } else if (value) {
        handleInput(value);
    }
});

document.addEventListener('keydown', function (event) {
    const key = event.key;

    if ((key >= '0' && key <= '9') || key === '.' || key === '%') {
        handleInput(key);
    } else if (key === '+') {
        handleInput('+');
    } else if (key === '-') {
        handleInput('−');
    } else if (key === '*') {
        handleInput('×');
    } else if (key === '/') {
        event.preventDefault();
        handleInput('÷');
    } else if (key === '(' || key === ')') {
        if (isEvaluated) {
            currentExpression = '';
            isEvaluated = false;
        }
        currentExpression += key;
        updateDisplay();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleEqual();
    } else if (key === 'Backspace') {
        handleBackspace();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        handleClear();
    }
});

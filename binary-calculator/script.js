// Elementi DOM
const display = document.getElementById('display');
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultBinary = document.getElementById('result-binary');
const resultDecimal = document.getElementById('result-decimal');
const num1Decimal = document.getElementById('num1-decimal');
const num2Decimal = document.getElementById('num2-decimal');
const operatorButtons = document.querySelectorAll('.operator-btn');
const clearBtn = document.getElementById('clear-btn');

// Funzione per validare input binario
function isValidBinary(str) {
    return /^[01]+$/.test(str);
}

// Funzione per convertire binario in decimale
function binaryToDecimal(binary) {
    if (!binary || !isValidBinary(binary)) return 0;
    return parseInt(binary, 2);
}

// Funzione per convertire decimale in binario
function decimalToBinary(decimal) {
    if (decimal < 0) {
        // Per numeri negativi, utilizziamo il segno -
        return '-' + Math.abs(decimal).toString(2);
    }
    return decimal.toString(2);
}

// Funzione per eseguire operazioni
function calculate(num1Binary, num2Binary, operation) {
    if (!isValidBinary(num1Binary) || !isValidBinary(num2Binary)) {
        return { error: 'Input non valido! Usa solo 0 e 1.' };
    }

    const num1Dec = binaryToDecimal(num1Binary);
    const num2Dec = binaryToDecimal(num2Binary);
    let resultDec;

    switch (operation) {
        case 'add':
            resultDec = num1Dec + num2Dec;
            break;
        case 'subtract':
            resultDec = num1Dec - num2Dec;
            break;
        case 'multiply':
            resultDec = num1Dec * num2Dec;
            break;
        case 'divide':
            if (num2Dec === 0) {
                return { error: 'Errore: divisione per zero!' };
            }
            resultDec = Math.floor(num1Dec / num2Dec);
            break;
        default:
            return { error: 'Operazione non valida!' };
    }

    return {
        binary: decimalToBinary(resultDec),
        decimal: resultDec,
        num1Dec: num1Dec,
        num2Dec: num2Dec
    };
}

// Funzione per mostrare il risultato
function showResult(result) {
    if (result.error) {
        display.value = result.error;
        resultBinary.textContent = '-';
        resultDecimal.textContent = '-';
        return;
    }

    display.value = result.binary;
    resultBinary.textContent = result.binary;
    resultDecimal.textContent = result.decimal;
    num1Decimal.textContent = result.num1Dec;
    num2Decimal.textContent = result.num2Dec;
}

// Event listener per i pulsanti operatori
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operation = button.dataset.op;
        const num1 = num1Input.value.trim();
        const num2 = num2Input.value.trim();

        if (!num1 || !num2) {
            display.value = 'Inserisci entrambi i numeri!';
            return;
        }

        const result = calculate(num1, num2, operation);
        showResult(result);
    });
});

// Event listener per il pulsante cancella
clearBtn.addEventListener('click', () => {
    num1Input.value = '';
    num2Input.value = '';
    display.value = '0';
    resultBinary.textContent = '-';
    resultDecimal.textContent = '-';
    num1Decimal.textContent = '-';
    num2Decimal.textContent = '-';
});

// Event listener per aggiornare le conversioni decimali in tempo reale
num1Input.addEventListener('input', (e) => {
    const value = e.target.value.trim();
    if (value && isValidBinary(value)) {
        num1Decimal.textContent = binaryToDecimal(value);
    } else if (value) {
        num1Decimal.textContent = 'Non valido';
    } else {
        num1Decimal.textContent = '-';
    }
});

num2Input.addEventListener('input', (e) => {
    const value = e.target.value.trim();
    if (value && isValidBinary(value)) {
        num2Decimal.textContent = binaryToDecimal(value);
    } else if (value) {
        num2Decimal.textContent = 'Non valido';
    } else {
        num2Decimal.textContent = '-';
    }
});

// Supporto per il tasto Invio
num1Input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        num2Input.focus();
    }
});

num2Input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        // Esegui l'addizione come operazione predefinita
        if (num1Input.value.trim() && num2Input.value.trim()) {
            const result = calculate(num1Input.value.trim(), num2Input.value.trim(), 'add');
            showResult(result);
        }
    }
});

// Previeni l'inserimento di caratteri non binari
[num1Input, num2Input].forEach(input => {
    input.addEventListener('keydown', (e) => {
        // Permetti: backspace, delete, tab, escape, enter
        if ([8, 9, 13, 27, 46].includes(e.keyCode) ||
            // Permetti: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true) ||
            // Permetti: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            return;
        }
        // Permetti solo 0 e 1
        if ((e.keyCode !== 48 && e.keyCode !== 49) && // Numeri normali
            (e.keyCode !== 96 && e.keyCode !== 97)) { // Numpad
            e.preventDefault();
        }
    });
});

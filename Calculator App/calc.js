const buttons = document.querySelectorAll('.btn');
const inputText = document.querySelector('.input');
const equals = document.getElementById('equals');

let firstNum = '';
let operator = '';
let secondNum = '';


buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.textContent;
        inputText.value += btn.textContent;

        if (!isNaN(value)) {
            // number
            if (!operator) {
                firstNum += value;

            } else {
                secondNum += value;

            }
        } else {
            // operator
            operator = value;

        }

        // UPDATE INPUT BOX
        inputText.value = firstNum + operator + secondNum;
    });
});

equals.addEventListener('click', () => {

    const operations = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '*': (a, b) => a * b,
        '/': (a, b) => a / b,
    };

    let result = operations[operator](Number(firstNum), Number(secondNum));

    inputText.value = result;

    // important: reset
    firstNum = result.toString();
    operator = '';
    secondNum = '';
});
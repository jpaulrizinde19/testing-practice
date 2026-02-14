function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1);
}

function reverseString(string) {
    return string.split("").reverse().join("");
}

const calculator = {
    add: (a, b) => a + b,
    substract : (a, b) => a - b,
    divide: (a, b) => b === 0 ? undefined : a / b,
    multiply: (a, b) =>  a * b,
}

function caesarCipher(string, shift) {
    return string.split('').map( char => {
        const code = char.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
        }

        if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
        }

        return char;
    }).join('');
}

function analyzeArray(array) {
    const aver = (array.reduce((prev, curr) => prev + curr, 0) / array.length).toFixed(2);
    const average = Number(aver);
    const min = _returnMin(array);
    const max = _returnMax(array);
    const length = array.length;

    return { average, min, max, length };
    
}

function _returnMin(array) {
    let curr = array[0];
    for (let num of array) {
        if (num < curr) {
            curr = num;
        }
    }
    return curr;
}

function _returnMax(array) {
    let curr = array[0];
    for (let num of array) {
        if (num > curr) {
            curr = num;
        }
    }
    return curr;
}


export { capitalize, reverseString, calculator, caesarCipher, analyzeArray }
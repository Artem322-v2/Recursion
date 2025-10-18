const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function summMassive (massive, index = 0) {
    if (index >= massive.length) {
        return 0;
    }

    return massive[index] + summMassive(massive, index + 1)
}

console.log(summMassive(numbers));

// Задание 2

function findMax (massive, index = 0) {
    if (index >= massive.length) {
        return 0;
    }

    const max = findMax(massive, index + 1);

    if (massive[index] > max) {
        return massive[index]
    }
     else {
        return max;
     }
}

console.log(findMax(numbers));

// Задание 4


function calculations() {

    return function fib (n) {

        if (n <= 1) {
            return n;
        }

            return fib(n-1) + fib(n-2)
            

    }

}

const createFibonacciCalculator = calculations();
console.log(createFibonacciCalculator(3));
console.log(createFibonacciCalculator(5));
console.log(createFibonacciCalculator(10));
console.log(createFibonacciCalculator(5));
console.log(createFibonacciCalculator(1));

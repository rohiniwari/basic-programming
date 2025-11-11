function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

function evenOdd(num) {
    return num % 2 === 0;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
console.log(evenOdd(4)); // true
console.log(evenOdd(5)); // false

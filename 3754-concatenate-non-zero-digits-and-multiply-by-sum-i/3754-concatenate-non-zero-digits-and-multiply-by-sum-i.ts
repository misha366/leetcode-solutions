function sumAndMultiply(n: number): number {
    let x = 0;
    let sum = 0;
    let place = 1;

    while (n > 0) {
        const digit = n % 10;
        n = Math.floor(n / 10);

        if (digit !== 0) {
            x += digit * place;
            sum += digit;
            place *= 10;
        }
    }

    return x * sum;
};
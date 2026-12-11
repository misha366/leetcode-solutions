function minimumMaxValue(n: number, index: number, value: number): number {
    if (value === 1) {
        return -1;
    }

    let factor = value;

    for (let divisor = 2; divisor * divisor <= value; divisor++) {
        if (value % divisor === 0) {
            factor = divisor;
            break;
        }
    }

    if (index > (value - factor) / 2) {
        return -1;
    }

    const remaining = n - index - 1;

    if (remaining === 0) {
        return value;
    }

    return value + factor + 2 * (remaining - 1);
};
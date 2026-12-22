function totalNumbers(digits: number[]): number {
    const counts: number[] = Array(10).fill(0);
    let total = 0;

    for (const digit of digits) {
        counts[digit]++;
    }

    for (let hundreds = 1; hundreds <= 9; hundreds++) {
        if (counts[hundreds] === 0) {
            continue;
        }
        counts[hundreds]--;

        for (let tens = 0; tens <= 9; tens++) {
            if (counts[tens] === 0) {
                continue;
            }
            counts[tens]--;

            for (let units = 0; units <= 8; units += 2) {
                if (counts[units] > 0) {
                    total++;
                }
            }

            counts[tens]++;
        }

        counts[hundreds]++;
    }

    return total;
};
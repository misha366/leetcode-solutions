function countBeautifulPairs(nums: number[]): number {
    const counts: number[] = Array(10).fill(0);
    let pairs = 0;

    for (const num of nums) {
        const lastDigit = num % 10;

        for (let digit = 1; digit <= 9; digit++) {
            let a = digit;
            let b = lastDigit;

            while (b !== 0) {
                const remainder = a % b;
                a = b;
                b = remainder;
            }

            if (a === 1) {
                pairs += counts[digit];
            }
        }

        let firstDigit = num;
        while (firstDigit >= 10) {
            firstDigit = Math.floor(firstDigit / 10);
        }
        counts[firstDigit]++;
    }

    return pairs;
};
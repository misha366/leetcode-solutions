function largestPalindromic(num: string): string {
    const counts: number[] = Array(10).fill(0);

    for (const digit of num) {
        counts[Number(digit)]++;
    }

    let half = '';
    let middle = '';

    for (let digit = 9; digit >= 0; digit--) {
        const pairs = Math.floor(counts[digit] / 2);

        if (digit !== 0 || half.length > 0) {
            half += String(digit).repeat(pairs);
        }

        if (middle === '' && counts[digit] % 2 === 1) {
            middle = String(digit);
        }
    }

    if (half === '' && middle === '') {
        return '0';
    }

    return half + middle + half.split('').reverse().join('');
};
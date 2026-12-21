function queryString(s: string, n: number): boolean {
    const lower = Math.floor(n / 2);
    let remaining = n - lower;

    if (remaining > s.length) {
        return false;
    }

    const seen = new Set<number>();

    for (let i = 0; i < s.length; i++) {
        if (s[i] === '0') {
            continue;
        }

        let value = 0;

        for (let j = i; j < s.length; j++) {
            value = value * 2 + Number(s[j]);

            if (value > n) {
                break;
            }

            if (value > lower && !seen.has(value)) {
                seen.add(value);
                remaining--;

                if (remaining === 0) {
                    return true;
                }
            }
        }
    }

    return false;
};
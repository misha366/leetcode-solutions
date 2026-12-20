function maxValidSplits(nums: number[]): number {
    const n = nums.length;

    function gcd(a: number, b: number): number {
        while (b !== 0) {
            const remainder = a % b;
            a = b;
            b = remainder;
        }

        return a;
    }

    const prefix: number[] = new Array(n + 1).fill(0);
    const suffix: number[] = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefix[i + 1] = gcd(prefix[i], nums[i]);
    }

    for (let i = n - 1; i >= 0; i--) {
        suffix[i] = gcd(suffix[i + 1], nums[i]);
    }

    const logs: number[] = new Array(n + 1).fill(0);
    for (let i = 2; i <= n; i++) {
        logs[i] = logs[Math.floor(i / 2)] + 1;
    }

    const table: number[][] = [nums.slice()];
    for (let level = 1; (1 << level) <= n; level++) {
        const length = 1 << level;
        const half = length >> 1;
        table[level] = [];

        for (let i = 0; i + length <= n; i++) {
            table[level][i] = gcd(table[level - 1][i], table[level - 1][i + half]);
        }
    }

    function rangeGcd(left: number, right: number): number {
        if (left > right) {
            return 0;
        }

        const level = logs[right - left + 1];
        const length = 1 << level;

        return gcd(table[level][left], table[level][right - length + 1]);
    }

    let answer = 0;
    for (let i = 0; i < n - 1; i++) {
        if (prefix[i + 1] === suffix[i + 1]) {
            answer++;
        }
    }

    for (let removed = 0; removed < n; removed++) {
        const target = gcd(prefix[removed], suffix[removed + 1]);
        let left = 0;
        let right = n - 1;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            let current = prefix[mid + 1];

            if (mid >= removed) {
                current = gcd(prefix[removed], rangeGcd(removed + 1, mid));
            }

            if (current === target) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        const first = left;
        left = 0;
        right = n - 1;

        while (left < right) {
            const mid = Math.floor((left + right + 1) / 2);
            let current = suffix[mid];

            if (mid <= removed) {
                current = gcd(rangeGcd(mid, removed - 1), suffix[removed + 1]);
            }

            if (current === target) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }

        const last = left;
        let score = last - first;

        if (removed > first && removed < last) {
            score--;
        }

        answer = Math.max(answer, score);
    }

    return answer;
};
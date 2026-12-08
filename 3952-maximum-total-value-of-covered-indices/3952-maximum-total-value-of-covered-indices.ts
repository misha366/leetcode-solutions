function maxTotal(nums: number[], s: string): number {
    let uncovered = 0;
    let covered = -Infinity;

    for (let i = 0; i < nums.length; i++) {
        if (s[i] === '0') {
            uncovered = Math.max(uncovered, covered);
            covered = -Infinity;
        } else {
            let nextUncovered = -Infinity;
            if (i > 0) {
                nextUncovered = Math.max(uncovered + nums[i - 1], covered);
            }
            const nextCovered = Math.max(uncovered, covered) + nums[i];

            uncovered = nextUncovered;
            covered = nextCovered;
        }
    }

    return Math.max(uncovered, covered);
};
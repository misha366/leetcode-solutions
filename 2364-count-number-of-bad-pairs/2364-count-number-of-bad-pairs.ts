function countBadPairs(nums: number[]): number {
    const counts = new Map<number, number>();
    let badPairs = 0;

    for (let i = 0; i < nums.length; i++) {
        const key = nums[i] - i;
        const goodPairs = counts.get(key) ?? 0;

        badPairs += i - goodPairs;
        counts.set(key, goodPairs + 1);
    }

    return badPairs;
};
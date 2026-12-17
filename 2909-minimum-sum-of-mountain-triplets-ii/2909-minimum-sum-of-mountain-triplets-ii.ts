function minimumSum(nums: number[]): number {
    const suffixMin: number[] = new Array(nums.length);
    suffixMin[nums.length - 1] = nums[nums.length - 1];

    for (let i = nums.length - 2; i >= 0; i--) {
        suffixMin[i] = Math.min(nums[i], suffixMin[i + 1]);
    }

    let leftMin = nums[0];
    let minSum = Infinity;

    for (let i = 1; i < nums.length - 1; i++) {
        const rightMin = suffixMin[i + 1];

        if (leftMin < nums[i] && rightMin < nums[i]) {
            minSum = Math.min(minSum, leftMin + nums[i] + rightMin);
        }

        leftMin = Math.min(leftMin, nums[i]);
    }

    return minSum === Infinity ? -1 : minSum;
};
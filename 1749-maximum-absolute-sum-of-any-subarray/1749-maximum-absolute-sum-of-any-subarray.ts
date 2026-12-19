function maxAbsoluteSum(nums: number[]): number {
    let sum = 0;
    let minSum = 0;
    let maxSum = 0;

    for (const num of nums) {
        sum += num;
        minSum = Math.min(minSum, sum);
        maxSum = Math.max(maxSum, sum);
    }

    return maxSum - minSum;
};
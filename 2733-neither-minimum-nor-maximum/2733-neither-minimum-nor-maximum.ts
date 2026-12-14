function findNonMinOrMax(nums: number[]): number {
    if (nums.length < 3) {
        return -1;
    }

    const min = Math.min(nums[0], nums[1], nums[2]);
    const max = Math.max(nums[0], nums[1], nums[2]);

    for (let i = 0; i < 3; i++) {
        if (nums[i] !== min && nums[i] !== max) {
            return nums[i];
        }
    }

    return -1;
};
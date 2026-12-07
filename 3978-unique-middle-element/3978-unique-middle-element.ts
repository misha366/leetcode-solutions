function isMiddleElementUnique(nums: number[]): boolean {
    const middle = Math.floor(nums.length / 2);
    const value = nums[middle];

    for (let i = 0; i < nums.length; i++) {
        if (i !== middle && nums[i] === value) {
            return false;
        }
    }

    return true;
};
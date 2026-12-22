function nextGreaterElements(nums: number[]): number[] {
    const result: number[] = new Array(nums.length).fill(-1);
    const stack: number[] = [];

    for (let i = 0; i < nums.length * 2; i++) {
        const index = i % nums.length;

        while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[index]) {
            const previous = stack.pop();
            result[previous] = nums[index];
        }

        if (i < nums.length) {
            stack.push(index);
        }
    }

    return result;
};
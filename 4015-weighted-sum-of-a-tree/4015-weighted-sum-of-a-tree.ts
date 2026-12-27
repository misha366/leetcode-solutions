function weightedSum(parent: number[], nums: number[]): number {
    const depth: number[] = new Array(parent.length).fill(0);
    depth[0] = 1;
    let height = 1;

    for (let i = 1; i < parent.length; i++) {
        const path: number[] = [];
        let node = i;

        while (depth[node] === 0) {
            path.push(node);
            node = parent[node];
        }

        while (path.length > 0) {
            const child = path.pop();
            depth[child] = depth[parent[child]] + 1;
            height = Math.max(height, depth[child]);
        }
    }

    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i] * (height - depth[i] + 1);
    }

    return sum;
};
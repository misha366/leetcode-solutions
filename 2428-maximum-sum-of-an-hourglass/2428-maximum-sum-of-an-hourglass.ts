function maxSum(grid: number[][]): number {
    let maximum = 0;

    for (let row = 0; row < grid.length - 2; row++) {
        for (let col = 0; col < grid[row].length - 2; col++) {
            const sum = grid[row][col] + grid[row][col + 1] + grid[row][col + 2]
                + grid[row + 1][col + 1]
                + grid[row + 2][col] + grid[row + 2][col + 1] + grid[row + 2][col + 2];

            maximum = Math.max(maximum, sum);
        }
    }

    return maximum;
};
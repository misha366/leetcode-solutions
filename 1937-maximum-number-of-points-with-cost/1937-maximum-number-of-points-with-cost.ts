function maxPoints(points: number[][]): number {
    const columns = points[0].length;
    const dp = [...points[0]];

    for (let row = 1; row < points.length; row++) {
        for (let col = 1; col < columns; col++) {
            dp[col] = Math.max(dp[col], dp[col - 1] - 1);
        }

        for (let col = columns - 2; col >= 0; col--) {
            dp[col] = Math.max(dp[col], dp[col + 1] - 1);
        }

        for (let col = 0; col < columns; col++) {
            dp[col] += points[row][col];
        }
    }

    let result = 0;
    for (const score of dp) {
        result = Math.max(result, score);
    }

    return result;
};
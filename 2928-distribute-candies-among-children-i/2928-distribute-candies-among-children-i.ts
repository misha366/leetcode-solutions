function distributeCandies(n: number, limit: number): number {
    function countWays(candies: number): number {
        if (candies < 0) {
            return 0;
        }

        return (candies + 1) * (candies + 2) / 2;
    }

    const excess = limit + 1;
    let ways = countWays(n);

    ways -= 3 * countWays(n - excess);
    ways += 3 * countWays(n - 2 * excess);
    ways -= countWays(n - 3 * excess);

    return ways;
};
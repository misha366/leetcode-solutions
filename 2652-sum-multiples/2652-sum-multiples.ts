function sumOfMultiples(n: number): number {
    function sumMultiples(divisor: number): number {
        const count = Math.floor(n / divisor);
        return divisor * count * (count + 1) / 2;
    }

    return sumMultiples(3) + sumMultiples(5) + sumMultiples(7)
        - sumMultiples(15) - sumMultiples(21) - sumMultiples(35)
        + sumMultiples(105);
};
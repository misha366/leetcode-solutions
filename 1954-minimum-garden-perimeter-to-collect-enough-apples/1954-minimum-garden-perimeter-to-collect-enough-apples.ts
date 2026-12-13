function minimumPerimeter(neededApples: number): number {
    let left = 0;
    let right = 100000;

    while (left < right) {
        const middle = Math.floor((left + right) / 2);
        const apples = 2 * middle * (middle + 1) * (2 * middle + 1);

        if (apples >= neededApples) {
            right = middle;
        } else {
            left = middle + 1;
        }
    }

    return left * 8;
};
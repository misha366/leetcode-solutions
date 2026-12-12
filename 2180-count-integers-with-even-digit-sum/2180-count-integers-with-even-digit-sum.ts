function countEven(num: number): number {
    let value = num;
    let digitSum = 0;

    while (value > 0) {
        digitSum += value % 10;
        value = Math.floor(value / 10);
    }

    return Math.floor((num - digitSum % 2) / 2);
};
function separateSquares(squares: number[][]): number {
    const events: number[][] = [];
    let totalArea = 0;

    for (const square of squares) {
        const y = square[1];
        const length = square[2];

        events.push([y, length]);
        events.push([y + length, -length]);
        totalArea += length * length;
    }

    events.sort((a, b) => a[0] - b[0]);

    let previousY = events[0][0];
    let width = 0;
    let area = 0;
    const target = totalArea / 2;

    for (const event of events) {
        const y = event[0];
        const nextArea = area + width * (y - previousY);

        if (width > 0 && nextArea >= target) {
            return previousY + (target - area) / width;
        }

        area = nextArea;
        width += event[1];
        previousY = y;
    }

    return previousY;
};
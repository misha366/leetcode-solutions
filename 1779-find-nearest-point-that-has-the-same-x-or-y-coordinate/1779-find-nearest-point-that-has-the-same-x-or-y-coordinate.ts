function nearestValidPoint(x: number, y: number, points: number[][]): number {
    let nearestIndex = -1;
    let minDistance = Infinity;

    for (let i = 0; i < points.length; i++) {
        const [pointX, pointY] = points[i];

        if (pointX === x || pointY === y) {
            const distance = Math.abs(x - pointX) + Math.abs(y - pointY);

            if (distance < minDistance) {
                minDistance = distance;
                nearestIndex = i;
            }
        }
    }

    return nearestIndex;
};
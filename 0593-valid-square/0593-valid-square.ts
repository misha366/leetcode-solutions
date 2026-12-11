function validSquare(p1: number[], p2: number[], p3: number[], p4: number[]): boolean {
    const points = [p1, p2, p3, p4];
    const distances: number[] = [];

    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const dx = points[i][0] - points[j][0];
            const dy = points[i][1] - points[j][1];
            distances.push(dx * dx + dy * dy);
        }
    }

    distances.sort((a, b) => a - b);

    return distances[0] > 0 &&
        distances[0] === distances[1] &&
        distances[1] === distances[2] &&
        distances[2] === distances[3] &&
        distances[4] === distances[5] &&
        distances[4] === 2 * distances[0];
};
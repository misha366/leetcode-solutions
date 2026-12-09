function countHighestScoreNodes(parents: number[]): number {
    const n = parents.length;
    const children: number[][] = Array.from({ length: n }, () => []);

    for (let node = 1; node < n; node++) {
        children[parents[node]].push(node);
    }

    const order = [0];

    for (let i = 0; i < order.length; i++) {
        for (const child of children[order[i]]) {
            order.push(child);
        }
    }

    const sizes = new Array<number>(n).fill(1);
    let highestScore = 0;
    let count = 0;

    for (let i = order.length - 1; i >= 0; i--) {
        const node = order[i];
        let score = 1;

        for (const child of children[node]) {
            sizes[node] += sizes[child];
            score *= sizes[child];
        }

        const remaining = n - sizes[node];
        if (remaining > 0) {
            score *= remaining;
        }

        if (score > highestScore) {
            highestScore = score;
            count = 1;
        } else if (score === highestScore) {
            count++;
        }
    }

    return count;
};
function reconstructQueue(people: number[][]): number[][] {
    people.sort((a, b) => {
        if (a[0] !== b[0]) {
            return a[0] - b[0];
        }
        return b[1] - a[1];
    });

    const n = people.length;
    const tree: number[] = new Array(n + 1).fill(0);
    const queue: number[][] = new Array(n);

    for (let i = 1; i <= n; i++) {
        tree[i] = i & -i;
    }

    let maxStep = 1;
    while (maxStep * 2 <= n) {
        maxStep *= 2;
    }

    for (const person of people) {
        let position = 0;
        let remaining = person[1] + 1;

        for (let step = maxStep; step > 0; step = Math.floor(step / 2)) {
            const next = position + step;
            if (next <= n && tree[next] < remaining) {
                position = next;
                remaining -= tree[next];
            }
        }

        queue[position] = person;

        for (let i = position + 1; i <= n; i += i & -i) {
            tree[i]--;
        }
    }

    return queue;
};
function leastInterval(tasks: string[], n: number): number {
    const counts: number[] = new Array(26).fill(0);
    let maxCount = 0;

    for (const task of tasks) {
        const index = task.charCodeAt(0) - 'A'.charCodeAt(0);
        counts[index]++;
        maxCount = Math.max(maxCount, counts[index]);
    }

    let maxCountTasks = 0;

    for (const count of counts) {
        if (count === maxCount) {
            maxCountTasks++;
        }
    }

    return Math.max(tasks.length, (maxCount - 1) * (n + 1) + maxCountTasks);
};
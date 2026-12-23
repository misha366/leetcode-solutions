function checkIfPrerequisite(numCourses: number, prerequisites: number[][], queries: number[][]): boolean[] {
    const graph: number[][] = [];
    const indegree: number[] = new Array(numCourses).fill(0);
    const ancestors: Uint32Array[] = [];
    const wordCount = Math.ceil(numCourses / 32);

    for (let i = 0; i < numCourses; i++) {
        graph.push([]);
        ancestors.push(new Uint32Array(wordCount));
    }

    for (const [from, to] of prerequisites) {
        graph[from].push(to);
        indegree[to]++;
    }

    const queue: number[] = [];

    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }

    let head = 0;

    while (head < queue.length) {
        const course = queue[head];
        head++;

        for (const next of graph[course]) {
            ancestors[next][course >>> 5] |= 1 << (course % 32);

            for (let i = 0; i < wordCount; i++) {
                ancestors[next][i] |= ancestors[course][i];
            }

            indegree[next]--;
            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    const answer: boolean[] = [];

    for (const [from, to] of queries) {
        const isPrerequisite = (ancestors[to][from >>> 5] & (1 << (from % 32))) !== 0;
        answer.push(isPrerequisite);
    }

    return answer;
};
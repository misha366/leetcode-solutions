function maximumBeauty(items: number[][], queries: number[]): number[] {
    items.sort((a, b) => a[0] - b[0]);

    for (let i = 1; i < items.length; i++) {
        items[i][1] = Math.max(items[i][1], items[i - 1][1]);
    }

    const answer: number[] = [];

    for (const query of queries) {
        let left = 0;
        let right = items.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (items[mid][0] <= query) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        answer.push(left === 0 ? 0 : items[left - 1][1]);
    }

    return answer;
};
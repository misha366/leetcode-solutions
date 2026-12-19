function totalCost(costs: number[], k: number, candidates: number): number {
    const heap: number[] = [];
    let left = 0;
    let right = costs.length - 1;
    let total = 0;

    function isLess(a: number, b: number): boolean {
        if (costs[a] !== costs[b]) {
            return costs[a] < costs[b];
        }
        return a < b;
    }

    function push(index: number): void {
        heap.push(index);
        let current = heap.length - 1;

        while (current > 0) {
            const parent = Math.floor((current - 1) / 2);
            if (!isLess(heap[current], heap[parent])) {
                break;
            }

            const temp = heap[current];
            heap[current] = heap[parent];
            heap[parent] = temp;
            current = parent;
        }
    }

    function pop(): number {
        const result = heap[0];
        const last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;
            let current = 0;

            while (true) {
                const leftChild = current * 2 + 1;
                const rightChild = current * 2 + 2;
                let smallest = current;

                if (leftChild < heap.length && isLess(heap[leftChild], heap[smallest])) {
                    smallest = leftChild;
                }
                if (rightChild < heap.length && isLess(heap[rightChild], heap[smallest])) {
                    smallest = rightChild;
                }
                if (smallest === current) {
                    break;
                }

                const temp = heap[current];
                heap[current] = heap[smallest];
                heap[smallest] = temp;
                current = smallest;
            }
        }

        return result;
    }

    for (let i = 0; i < candidates && left <= right; i++) {
        push(left);
        left++;
    }

    for (let i = 0; i < candidates && left <= right; i++) {
        push(right);
        right--;
    }

    for (let i = 0; i < k; i++) {
        const index = pop();
        total += costs[index];

        if (left <= right) {
            if (index < left) {
                push(left);
                left++;
            } else {
                push(right);
                right--;
            }
        }
    }

    return total;
};
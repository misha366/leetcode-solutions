function pickGifts(gifts: number[], k: number): number {
    const siftDown = (start: number): void => {
        let index = start;

        while (index * 2 + 1 < gifts.length) {
            let largest = index * 2 + 1;
            const right = largest + 1;

            if (right < gifts.length && gifts[right] > gifts[largest]) {
                largest = right;
            }

            if (gifts[index] >= gifts[largest]) {
                break;
            }

            const value = gifts[index];
            gifts[index] = gifts[largest];
            gifts[largest] = value;
            index = largest;
        }
    };

    let total = 0;

    for (const gift of gifts) {
        total += gift;
    }

    for (let i = Math.floor(gifts.length / 2) - 1; i >= 0; i--) {
        siftDown(i);
    }

    for (let i = 0; i < k; i++) {
        if (gifts[0] === 1) {
            break;
        }

        const remaining = Math.floor(Math.sqrt(gifts[0]));
        total -= gifts[0] - remaining;
        gifts[0] = remaining;
        siftDown(0);
    }

    return total;
};
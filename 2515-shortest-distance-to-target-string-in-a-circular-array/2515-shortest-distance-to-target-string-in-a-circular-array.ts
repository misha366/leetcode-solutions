function closestTarget(words: string[], target: string, startIndex: number): number {
    for (let distance = 0; distance <= Math.floor(words.length / 2); distance++) {
        const right = (startIndex + distance) % words.length;
        const left = (startIndex - distance + words.length) % words.length;

        if (words[right] === target || words[left] === target) {
            return distance;
        }
    }

    return -1;
};
function pancakeSort(arr: number[]): number[] {
    const flips: number[] = [];

    function flip(k: number): void {
        let left = 0;
        let right = k - 1;

        while (left < right) {
            const value = arr[left];
            arr[left] = arr[right];
            arr[right] = value;
            left++;
            right--;
        }
    }

    for (let size = arr.length; size > 1; size--) {
        const index = arr.indexOf(size);

        if (index === size - 1) {
            continue;
        }

        if (index > 0) {
            flip(index + 1);
            flips.push(index + 1);
        }

        flip(size);
        flips.push(size);
    }

    return flips;
};
function prevPermOpt1(arr: number[]): number[] {
    let i = arr.length - 2;

    while (i >= 0 && arr[i] <= arr[i + 1]) {
        i--;
    }

    if (i < 0) {
        return arr;
    }

    let j = arr.length - 1;

    while (arr[j] >= arr[i]) {
        j--;
    }

    while (arr[j - 1] === arr[j]) {
        j--;
    }

    const value = arr[i];
    arr[i] = arr[j];
    arr[j] = value;

    return arr;
};
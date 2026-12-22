function maxVowels(s: string, k: number): number {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    let count = 0;
    let maximum = 0;

    for (let i = 0; i < s.length; i++) {
        if (vowels.has(s[i])) {
            count++;
        }

        if (i >= k && vowels.has(s[i - k])) {
            count--;
        }

        if (i >= k - 1) {
            maximum = Math.max(maximum, count);
        }
    }

    return maximum;
};
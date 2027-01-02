function lexSmallest(s: string): string {
    let smallest = s;
    let reversedPrefix = '';
    let reversedSuffix = '';

    for (let i = 0; i < s.length; i++) {
        reversedPrefix = s[i] + reversedPrefix;
        reversedSuffix = reversedSuffix + s[s.length - 1 - i];

        const prefixCandidate = reversedPrefix + s.slice(i + 1);
        const suffixCandidate = s.slice(0, s.length - 1 - i) + reversedSuffix;

        if (prefixCandidate < smallest) {
            smallest = prefixCandidate;
        }
        if (suffixCandidate < smallest) {
            smallest = suffixCandidate;
        }
    }

    return smallest;
};
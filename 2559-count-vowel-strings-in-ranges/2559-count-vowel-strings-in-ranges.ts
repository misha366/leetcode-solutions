function vowelStrings(words: string[], queries: number[][]): number[] {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    const prefix: number[] = [0];

    for (const word of words) {
        let count = prefix[prefix.length - 1];
        if (vowels.has(word[0]) && vowels.has(word[word.length - 1])) {
            count++;
        }
        prefix.push(count);
    }

    const answer: number[] = [];
    for (const [left, right] of queries) {
        answer.push(prefix[right + 1] - prefix[left]);
    }

    return answer;
};
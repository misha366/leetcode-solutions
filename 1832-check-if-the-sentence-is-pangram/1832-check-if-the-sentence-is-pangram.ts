function checkIfPangram(sentence: string): boolean {
    const letters = new Set<string>();

    for (const letter of sentence) {
        letters.add(letter);
    }

    return letters.size === 26;
};
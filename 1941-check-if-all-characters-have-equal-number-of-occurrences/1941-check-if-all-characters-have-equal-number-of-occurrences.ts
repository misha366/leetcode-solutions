function areOccurrencesEqual(s: string): boolean {
    const counts = new Map<string, number>();

    for (const char of s) {
        counts.set(char, (counts.get(char) ?? 0) + 1);
    }

    const frequency = counts.get(s[0]);

    for (const count of counts.values()) {
        if (count !== frequency) {
            return false;
        }
    }

    return true;
};
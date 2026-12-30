function scoreBalance(s: string): boolean {
    let total = 0;

    for (let i = 0; i < s.length; i++) {
        total += s.charCodeAt(i) - 96;
    }

    let left = 0;

    for (let i = 0; i < s.length - 1; i++) {
        left += s.charCodeAt(i) - 96;
        if (left === total - left) {
            return true;
        }
    }

    return false;
};
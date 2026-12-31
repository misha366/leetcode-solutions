function makeSmallestPalindrome(s: string): string {
    const chars = s.split('');
    let left = 0;
    let right = chars.length - 1;

    while (left < right) {
        if (chars[left] < chars[right]) {
            chars[right] = chars[left];
        } else {
            chars[left] = chars[right];
        }

        left++;
        right--;
    }

    return chars.join('');
};
function maxNonDecreasingLength(nums1: number[], nums2: number[]): number {
    let length1 = 1;
    let length2 = 1;
    let longest = 1;

    for (let i = 1; i < nums1.length; i++) {
        let next1 = 1;
        let next2 = 1;

        if (nums1[i - 1] <= nums1[i]) {
            next1 = Math.max(next1, length1 + 1);
        }
        if (nums2[i - 1] <= nums1[i]) {
            next1 = Math.max(next1, length2 + 1);
        }
        if (nums1[i - 1] <= nums2[i]) {
            next2 = Math.max(next2, length1 + 1);
        }
        if (nums2[i - 1] <= nums2[i]) {
            next2 = Math.max(next2, length2 + 1);
        }

        length1 = next1;
        length2 = next2;
        longest = Math.max(longest, length1, length2);
    }

    return longest;
};
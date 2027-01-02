/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function removeZeroSumSublists(head: ListNode | null): ListNode | null {
    const dummy: ListNode = { val: 0, next: head };
    const lastNodes = new Map<number, ListNode>();
    let sum = 0;
    let node: ListNode | null = dummy;

    while (node !== null) {
        sum += node.val;
        lastNodes.set(sum, node);
        node = node.next;
    }

    sum = 0;
    node = dummy;

    while (node !== null) {
        sum += node.val;
        node.next = lastNodes.get(sum)!.next;
        node = node.next;
    }

    return dummy.next;
};
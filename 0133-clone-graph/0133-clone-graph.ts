/**
 * Definition for _Node.
 * class _Node {
 *     val: number
 *     neighbors: _Node[]
 * 
 *     constructor(val?: number, neighbors?: _Node[]) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.neighbors = (neighbors===undefined ? [] : neighbors)
 *     }
 * }
 * 
 */

function cloneGraph(node: _Node | null): _Node | null {
    if (node === null) {
        return null;
    }

    const root: _Node = { val: node.val, neighbors: [] };
    const copies = new Map<_Node, _Node>([[node, root]]);
    const queue: _Node[] = [node];

    for (let i = 0; i < queue.length; i++) {
        const current = queue[i];
        const copy = copies.get(current)!;

        for (const neighbor of current.neighbors) {
            if (!copies.has(neighbor)) {
                copies.set(neighbor, { val: neighbor.val, neighbors: [] });
                queue.push(neighbor);
            }

            copy.neighbors.push(copies.get(neighbor)!);
        }
    }

    return root;
};
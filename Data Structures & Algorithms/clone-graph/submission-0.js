/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if(!node) return null
        const oldToNew=new Map()

        function dfs(node){
            if(oldToNew.has(node)){
                return oldToNew.get(node)
            }
            const clone = new Node(node.val)
            oldToNew.set(node,clone)
            for(const neighbor of node.neighbors){
                clone.neighbors.push(dfs(neighbor))
            }

            return clone;
        }
        return dfs(node)
    }
}

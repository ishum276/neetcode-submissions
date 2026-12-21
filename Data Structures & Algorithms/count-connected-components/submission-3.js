class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        const graph=Array.from({length:n},()=>[])
        for(const [a,b] of edges){
            graph[a].push(b)
            graph[b].push(a)
        }
        let count=0
        const visited= new Set()
        function dfs(node){
            if(visited.has(node)) return;
            visited.add(node)

            for(const neighbor of graph[node]){
                dfs(neighbor)
            }
        }
       for(let i=0;i<n;i++){
        if(!visited.has(i)){ dfs(i)
        count++}
       }
        return count;
    }
}

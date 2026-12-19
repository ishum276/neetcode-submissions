class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const graph= Array.from({length:numCourses},()=>[])
        for( const [a,b] of prerequisites){
            graph[a].push(b)
        }
        const visiting = new Set()
        const visited= new Set()
        function dfs(course){
            if(visiting.has(course)) return false;
            if(visited.has(course)) return true;
            visiting.add(course)

            for(const next of graph[course]){
                if(!dfs(next)) return false;
            }
            visiting.delete(course)
            visited.add(course)
            return true
        }
        for(let i=0;i<numCourses;i++){
            if(!dfs(i)) return false;
        }
        return true;
    }
}

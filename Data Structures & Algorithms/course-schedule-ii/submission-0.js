class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const graph= Array.from({length:numCourses},()=>[])
        const visiting = new Set()
        const visited= new Set()
        const result=[]
        for(const [a,b] of prerequisites){
            graph[a].push(b)
        }
        function dfs(course){
            if(visiting.has(course)) return false;
            if(visited.has(course)) return true;
            visiting.add(course)
            for(const next of graph[course]){
                if(!dfs(next)) return false;
            }
            visiting.delete(course)
            visited.add(course)
            result.push(course)
            return true;
        }
        for(let i=0;i<numCourses;i++){
            if(!dfs(i)) return []
        }
        return result;

    }
}

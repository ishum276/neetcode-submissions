class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const rows=heights.length
        const cols=heights[0].length;
        const pacific = Array.from({length:rows}, ()=> Array(cols).fill(false))
        const atlantic = Array.from({length:rows}, ()=> Array(cols).fill(false))

        const result=[]
        const directions=[[0,1],[1,0],[-1,0],[0,-1]]
        function dfs(r,c,visited){
            visited[r][c]=true;
            for(const [dr,dc] of directions){
                const nr=r+dr
                const nc=c+dc
            if(nc<0||nr<0||nc>=cols||nr>=rows||heights[nr][nc]<heights[r][c] ||visited[nr][nc]) continue;
            dfs(nr,nc,visited)
            }
        }

        for(let r=0;r<rows;r++){
            dfs(r,0,pacific)
        }
        for(let r=0;r<rows;r++){
            dfs(r,cols-1,atlantic)
        }
        for(let c=0;c<cols;c++){
            dfs(rows-1,c,atlantic)
        }
        for(let c=0;c<cols;c++){
            dfs(0,c,pacific)
        }
        for(let r=0;r<rows;r++){
            for(let c=0;c<cols;c++){
                if(atlantic[r][c]&&pacific[r][c]){
                    result.push([r,c])
                }
            }
        }
        return result;
    }
}

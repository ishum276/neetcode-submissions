class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
    const rows=grid.length
    const cols=grid[0].length
    function dfs(row,col){
        if(row<0 || row>=rows ||col<0 || col>=cols || grid[row][col]===0) return 0
        let count=1
        grid[row][col]=0
        count += dfs(row+1,col)
        count += dfs(row-1,col)
        count += dfs(row,col-1)
        count += dfs(row,col+1)
        return count
    }
    let maxArea=0;
    for(let row=0;row<rows;row++){
        for(let col=0;col<cols;col++){
            if(grid[row][col]===1){
           let area= dfs(row,col)
           maxArea=Math.max(area,maxArea)}
        }
    }
    return maxArea;
    }
};

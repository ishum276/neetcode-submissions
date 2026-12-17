class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const rows=grid.length
        const cols=grid[0].length
        let fresh=0
        const queue=[]
        let minutes=0
        for(let r=0;r<rows;r++){
            for(let c=0;c<cols;c++){
                if(grid[r][c]===2)
                queue.push([r,c])
                else if(grid[r][c]===1) fresh++
            }
        }
        let head=0
        const directions=[[1,0],[0,1],[-1,0],[0,-1]]
        while(head<queue.length && fresh>0){
            let size=queue.length-head;
            for(let i=0;i<size;i++){
                const [r,c] = queue[head++]
                for(const [dr,dc] of directions){
                    const nr=r+dr;
                    const nc=c+dc
                    if(nr<0 || nc<0 ||nc>=cols ||nr>=rows || grid[nr][nc]!==1) continue
                    grid[nr][nc]=2
                    fresh--;
                    queue.push([nr,nc])
                }
            }
            minutes++
        }
        return fresh===0?minutes:-1;
    }
}

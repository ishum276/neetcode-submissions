class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const rows=board.length;
        const cols=board[0].length
        function dfs(r,c){
            if(r<0||c<0||c>=cols||r>=rows||board[r][c]!=='O') return;
                board[r][c]='S'
                dfs(r+1,c)
                dfs(r-1,c)
                dfs(r,c+1)
                dfs(r,c-1)
            
        }
        for(let r=0;r<rows;r++){
            dfs(r,0)
            dfs(r,cols-1)
        }
        for(let c=0;c<cols;c++){
            dfs(0,c)
            dfs(rows-1,c)
        }
        for(let r=0;r<rows;r++){
            for(let c=0;c<cols;c++){
                if(board[r][c]==='O'){
                    board[r][c]='X'
                }
                else if(board[r][c]==='S'){
                    board[r][c]='O'
                }
            }
        }
    }
}

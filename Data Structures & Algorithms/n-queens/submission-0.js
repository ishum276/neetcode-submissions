class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const cols = new Set()
        const diagonal1=new Set()
        const diagonal2= new Set()
        const board= Array.from({length:n},()=>Array(n).fill('.'))
        const result=[]
        function backtrack(row){
            if(row===n){
                result.push(board.map(r=>r.join('')))
                return;
            }
            for(let col=0;col<n;col++){
                if(cols.has(col)||diagonal1.has(row-col)||diagonal2.has(row+col)) {continue}
                cols.add(col)
                diagonal1.add(row-col)
                diagonal2.add(row+col)
                board[row][col]='Q'

                backtrack(row+1)
                cols.delete(col)
                diagonal1.delete(row-col)
                diagonal2.delete(row+col)
                board[row][col]='.'
            }
        }
        backtrack(0)
        return result;
    }
}

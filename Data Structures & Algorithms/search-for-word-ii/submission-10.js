class TrieNode{
    constructor(){
        this.children= new Map()
        this.word=null
    }
}
class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        const root= new TrieNode()
        for(const word of words){
            let current=root
            for(const char of word){
                if(!current.children.has(char)){
                    current.children.set(char,new TrieNode())
                }
                current=current.children.get(char)
            }
            current.word=word
        }
        const result=[]
        const rows=board.length
        const cols=board[0].length
        function dfs(row,col,parent){
            if(row<0||col<0||col>=cols||row>=rows){
                return;
            }
            const char=board[row][col]
            if(!parent.children.has(char)){ return}
            
            const node=parent.children.get(char)
            if(node.word!==null){
                result.push(node.word)
                node.word=null
            }
            board[row][col]='#'
            dfs(row-1,col,node)
            dfs(row+1,col,node)
            dfs(row,col-1,node)
            dfs(row,col+1,node)
            board[row][col]=char
            if(node.children.size===0){
                parent.children.delete(char)
            }
        }
        for(let row=0;row<rows;row++){
            for(let col=0;col<cols;col++){
                dfs(row,col,root)
            }
        }
        return result
    }
}

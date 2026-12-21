class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        const words= new Set(wordList)
        if(!words.has(endWord)) return 0
        const queue=[[beginWord,1]]
        words.delete(beginWord)
        while(queue.length){
            const [word,level]= queue.shift()
            if(word===endWord) return level;
            for(let i=0;i<word.length;i++){
                for(let c=97;c<=122;c++){
                    let newWord= word.slice(0,i) + String.fromCharCode(c) + word.slice(i+1)
                    if(words.has(newWord)){
                        queue.push([newWord,level+1])
                        words.delete(newWord)
                    }
                }
            }

        }
        return 0;
    }
}

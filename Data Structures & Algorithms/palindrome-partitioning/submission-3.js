class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
        const temp=[]
        const result=[]
        function isPallindrome(str){
            let left = 0;
            let right=str.length-1
            while(left<right){
                if(str[left]!==str[right]) return false;
                left++
                right--
            }
            return true;
        }
        function backtrack(start){
            if(start===s.length) { 
            result.push([...temp]);
            return; }
            for(let end=start;end<s.length;end++){
            const substring=s.slice(start,end+1)
            
            if(isPallindrome(substring)) {
            temp.push(substring)
            backtrack(end+1)
            temp.pop()
            }
            }

        }
        backtrack(0)
        return result;
    }
}

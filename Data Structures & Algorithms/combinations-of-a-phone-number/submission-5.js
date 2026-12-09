class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
         if(digits==="") return [];
        const result=[]
        const digitMap ={
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz"
    };
    const digit = digits.split("")
    function backtrack(index,tempString){
        if(tempString.length===digits.length){
            result.push(tempString)
            return
        }
        const letters= digitMap[digit[index]]
        for(const char of letters){
            backtrack(index+1,tempString+char)

        }

    }
    backtrack(0,"")
    return result;
       
    }

    
}

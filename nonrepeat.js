// find a nonrepeated character

function nonReseatedChar(str) {
    const charMap = {}
    for (let char of str) {
        charMap[char] = ++charMap[char] ||1
    }
    
    // let result = [] ; collect all characters that only occurs once 
    for (let char of str) {
       if (charMap[char] === 1) {
        return char
        // result.push(char)
       }
    }
    // return result.length > 0 ? result : null
    return null 
}
console.log(nonReseatedChar("programmimg"))
// return the character that is most commomnly used in the string.
//ex. maxChar("abccccccccdd")

function maxChar (str){
    const charMap = {}
    let max = 0
    let maxChar=""
    for(let char of str){
        charMap[char]= ++charMap[char]||1
    }

    /*for(const[key,value]of Object.entries(charMap)){
        console.log(key,value);
    }
    return charMap
}
console.log (maxChar("abccccccccdd"));*/
    for (let key in charMap){
        if(charMap[key]>max){
            max = charMap[key]
            maxChar = key
        }
    }
    return maxChar
}
console.log (maxChar("abccccccccccdd"));
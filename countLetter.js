function countLetter(word) {
    return word.replace(/\s/g,"").length;
//    const letters = word.trim().split("")
//    return letters.length
} 
console.log (countLetter("programm  "))

/* function compare1(a,b) {
    // return b[1]-a[1];
    return b[1] -a[1]===0 ? a[0].localeCompare(b[0]) : b[1] -a[1]
}
function countLetter(str) {
    let charMap = {}
    
    for(let char of str){
        charMap[char]= ++charMap[char]||1
    }
    const sorted =Object.entries(charMap).sort(compare1);
    return sorted
}

// console.log(JSON.stringify(countLetter("programm")))*/
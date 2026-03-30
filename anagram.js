//check to see if two provided strings are anagram of each other.

/*function cleanStr(str){
    return str.toLowerCase().replace(/[\W]/g,'').split('').sort().join('')

}
function anagram(stringA, stringB){
    return cleanStr(stringA)===cleanStr(stringB)

}*/
var isAnagram = function(s, t) {
    function cleanStr(str){
       return str.toLowerCase().replace(/[^a-z0-9]/g,"").split("").sort().join("")
    }
    return cleanStr(s) === cleanStr(t)
}
console.log(isAnagram("rat", "car"));
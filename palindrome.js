//palindromes are strings that are from same word.
//ex. madam
//return true or false

function palindrome (s) {
    //const reversed = str.split("").reverse().join("")
   // return str === reversed
   const reversed = s.replace(/[^a-z0-9]/gi,'').toLowerCase()

    return  reversed === reversed.split('').reverse().join('')
}
console.log(palindrome("madam"));
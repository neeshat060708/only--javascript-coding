// check the vowel
//ex vowels("How are you?")

function vowels(str){
    const vowelCheck = ['a','e','i','o','u']
    // let result = "" return only vowels
    let count = 0
    for (let char of str.toLowerCase()) {
        if(vowelCheck.includes(char)) count++ 
        //  result += char, return only vowels
        //  result.push(char) return as an array
        }
        return count
    }
    console.log(vowels("How are you?"));

    //const matches = str.matches(/[aeiou]/gi)
    // return matches ? matches.length : 0

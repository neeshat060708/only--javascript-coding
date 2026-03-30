//write a function that accepts a strig.
//the function should capitalize  the first letter of each word.

/*function capitalize (str){
    const words = str.split(' ')

    return words.map(word =>word[0].toUpperCase()+ word.slice(1)).join(' ')

}
console.log(capitalize("this is a toy"));*/

function capitalize(sentence) {
    
    return sentence.charAt(0).toUpperCase() + sentence.slice(1)
}
console.log(capitalize("this is a toy"))
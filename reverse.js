/*function reverse(str){
    let reverse = ""
    for(let char of str){
        reverse = char + reverse
        
    }
   return reverse 
}
console.log(reverse("Hello"));

Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.

 

Example 1:

Input: s = ["h","e","l","l","o"]
Output: ["o","l","l","e","h"] */

function reverse(arr) {
    // const arr = ["h","e","l","l","o"]
    return arr.reverse()
}
console.log(reverse(["h","e","l","l","o"]))
/*var reverseString = function(s) {
      let left = 0
      let right = s.length - 1

     while(left <right){
        [s[left],s[right]] = [s[right], s[left]]
        left ++
        right --
     }
     return s
     
    } 
     console.log(reverseString(["h","e","l","l","o"]))



/*function reverseInt(n) {
    const reverse = n.toString().split("").reverse().join("")
    return parseInt (reverse) * Math.sign(n)
}
console.log(reverseInt(-15)) */


/* reverse word in a sentebce

function reverse(str) {
   return str.trim().split(/\s+/).reverse().join(" ")
}
console.log(reverse(" I love coding"))*/
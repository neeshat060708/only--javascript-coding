// find the largest element of a nested array

function largestElement(nestedArr) {
    let largest = nestedArr[0][0]
    for (let arr of nestedArr) {
       for (let num of arr) {
        if (num > largest) {
           largest = num 
        }
       } 
    }
    return largest
}
console.log(largestElement([[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]]))
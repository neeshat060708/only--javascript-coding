// find maximum number
function maxNum(arr){
    let max = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
         }
       
        
    }
    return max
     }
console.log(maxNum([3,4,6,7,8,8,8,9]));
 
// reduce
const arr = [10, 5, 20, 8];

const max = arr.reduce((acc, num) => Math.max(acc, num), -Infinity);

console.log(max); // 20
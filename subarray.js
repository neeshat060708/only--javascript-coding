// Given an array and chunk size,divide the array into many subarray.
//ex.chunk([1,2,3,4],2)->[[1,2],[3,4]]
//chunk([1,2,3,4,5,6,7],4)

/*function chunk(array,size) {
    let result= []
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size))
        
    }
    return result

}
console.log(chunk([1,2,3,4,5,6,7,8],3));*/

//Split an array into even and odd numbers.

function splitByCondition(arr) {
     let evens = arr.filter(num => num % 2 ===0)
     let odds = arr.filter(num => num % 2 !== 0)
     return [evens, odds]
}
console.log(JSON.stringify(splitByCondition([1,2,3,4,5,6,7,8])));

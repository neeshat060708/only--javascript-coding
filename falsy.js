// remove falsy value from an array

function removeFalsy(arr) {
    return arr.filter(Boolean)
}
console.log(removeFalsy([0,"hello",false, "", undefined, 42,null]))
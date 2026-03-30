//Two Sum Problem: Algorithm: Use a hash map to store seen elements and their indices, 
// check for the complement.

/*function twoSum(nums, target) {
    let numMap = new Map(); // Stores numbers and their indices
    
    for (let i = 0; i < nums.length; i++) {


let complement = target - nums[i];
        
if (numMap.has(complement)) {
    return [numMap.get(complement), i]; // Return indices of the two numbers
}

numMap.set(nums[i], i); // Store the current number and its index
}

return []; // Return an empty array if no pair is found
}

// Example usage:
console.log(twoSum([2, 7, 11, 15], 9)); // Output: [0, 1] (since 2 + 7 = 9)*/

function twoSum(nums,target) {
    // let result = []  return all matching pairs
    for (let i = 0; i < nums.length; i++) {
      for (let j = i+1; j < nums.length; j++) {
        if ( nums[j] === target - nums[i])
            return [i,j]
        // result.push([i,j])
        
      }  
        
    }
    // return result
    return []
}
console.log(twoSum([3,2,4],6))
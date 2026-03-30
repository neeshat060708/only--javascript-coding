function maxConsecutiveNum(arr,target) {
    let maxCount = 0;
    let currentCount = 0;

    for (let num of arr) {
      if (num === target) {
        currentCount ++
        maxCount = Math.max(maxCount,currentCount)
      } else {
        currentCount = 0
      }  
    }
    return maxCount
}
console.log(maxConsecutiveNum([2,2,0,0,2,2,2,2,3],2))
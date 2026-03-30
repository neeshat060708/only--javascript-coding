/*function maxFrequent(arr) {
    let freqMap = {}
    let max = 0
    let maxFrequentElement = null
    
    arr.forEach(num => {
        freqMap[num] = ++freqMap[num] ||0
        if (freqMap[num]> max) {
           max = freqMap[num] 
           maxFrequentElement = num
        }
    });
    return maxFrequentElement
}
console.log(maxFrequent([3,3,2,1,3,2,2,2,2]))*/

function mostFrequentNumber(arr) {
    let frequency = {}
    let maxFreq = 0
    let mostFrequent

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i];
        frequency[num] = (frequency[num] || 0) +1

        if(frequency[num]>maxFreq){
            maxFreq = frequency[num]
            mostFrequent = num
        }
        
    }
    return maxFreq > 1 ? mostFrequent : -1
}
console.log(mostFrequentNumber([3,4,2,5,6]))
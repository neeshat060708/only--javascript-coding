function isPrime(num) {
    if (num<= 1) {
        return false
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if(num % i === 0) return false 
        
    }
    return true
}
function findPrime(arr) {
    return arr.filter(isPrime)
}
console.log(findPrime([4,3,5,6,7,12,11]))

/* function findPrime(num) {
    if(num <= 1) return false
     if(num === 2) {
        return true
    }
    if(num % 2 === 0) {
        return false
    }
   
    
let loopCounter = 0;
//  for (let i = 2; i <= Math.sqrt(num); i++) {
 //for(let i = 3; i <=Math.sqrt(num);i++){
for (let i = 3; i <= Math.sqrt(num); i= i+2) {
    loopCounter ++
    // if(num % 2 === 0){
        // return false
    // }
    
    if(num % i === 0){
        console.log("loop run times = " + loopCounter);
        return false;
    }
    
}
    console.log("loop run times = " + loopCounter)
    return true
}

function primeSum(arr) {
    const newArray = arr.filter(findPrime)
    return newArray.reduce((sum,num)=> sum+num, 0)
}

//console.log(primeSum([1,2,3,4,5,6,7,8,9,10,11,13]))
  console.log(findPrime(10201))
// console.log(findPrime(9))
// console.log(findPrime(6))
// console.log(findPrime(5))*/
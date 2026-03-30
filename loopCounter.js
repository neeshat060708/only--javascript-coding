function print(n) {
    let loopCounter = 0;
   for (let i = 1; i <= n; i++) {
    loopCounter ++
    // console.log("loop run times = " + loopCounter);
    if (i % 3 === 0) {
      console.log("aha")
      //console.log("loop run times = " + loopCounter);  
    }
    
   } 
}
console.log(print(10))
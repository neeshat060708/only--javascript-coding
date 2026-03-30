//write a programm that console log the numbers
//from 1 to n but for multiply of three print "fizz"
//instead of the number and multiply of five print "buzz".
//which are multiply of both 3 and 5 print "fizzbuzz".

function fizzbuzz(n) {
   for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz")
    } else if(i%3 === 0) {
        console.log("fizz")
    }else if(i%5 === 0){
        console.log("buzz")
    }else{
       console.log(i) 
    }
    
   } 
}
fizzbuzz(15)
//Fibonacci series -> 0,1,1,2,3,5,8,13,21,34...
//F(0)= 0, F(1)= 1
//F(n) = F(n-1) + F(n-2), for n>1
 
/*function fib(n){
    const arr = [0,1];
    for (let i = 2; i <= n; i++) {
       arr.push(arr[i-1] + arr[i-2]); 
        
    }
    return arr
}
console.log(fib(5));*/

// recursive solution
function fib(n) {
    if(n <= 1) return n;
    return fib(n-1) + fib(n-2);
}
console.log (fib(4));
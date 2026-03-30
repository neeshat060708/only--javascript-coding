//A closure in JavaScript is a function that remembers the variables
//  from its outer scope even after the outer function has finished executing.

//Counter Function Using Closure

function createCounter() {
    let count = 0; // This variable is private to the closure
    
    return function () {
        count++; // Increments the count
        console.log(`Count: ${count}`);
    };
}

const counter = createCounter(); // Create a new counter instance

counter(); // Count: 1
counter(); // Count: 2
counter(); // Count: 3


// customizable adder

function createAdder(x) {
    return function(y) {
        return x + y; // Remembers `x`
    };
}

const add5 = createAdder(5);
console.log(add5(3)); // Output: 8
console.log(add5(10)); // Output: 15
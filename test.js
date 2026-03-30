const fruits =  ["apple", "banana", "apple", "orange"];

const count = fruits.reduce((acc,fruit)=>{
    acc[fruit] = (acc[fruit]|| 0) + 1
   return acc
},{})
console.log(count)
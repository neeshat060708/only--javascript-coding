
/*function sum(arr) {
   /* let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        
    }
    return sum
    return arr.reduce((sum,num)=>sum+num, 0)
    
}
console.log(sum([5,4,3,12,34,45,7]))*/

const users = [
 {firstName:"Donald",lastName:"trump", age: 75},
  {firstName:"sultan",lastName:"Ahmed", age: 26},
   {firstName:"Mahfuza",lastName:"Neeshat", age: 26},
    {firstName:"Mustaneer",lastName:"saheim", age: 50}
]

const output = users.reduce(function(acc, curr){
    if(curr.age < 30){
        acc.push(curr.firstName);  //if age of current user is < 30, push there firstName into the acc array
    }
    return acc;
}, [])
console.log(output)

const groupBy = users.reduce(function(acc, curr){
    if(acc[curr.age]){
       acc[curr.age] = ++acc[curr.age] ;  
    }else{
        acc[curr.age] = 1
    }
    return acc;
}, {})
console.log(groupBy)
//remove duplicate array

/*function removeDuplicate(arr){
    return Array.from (new Set(arr))
}
console.log (removeDuplicate([5,3,3,8,8,1,6,7]));

// remove duplicate word
 function removeDuplicate(str){
       return [...new Set(str.split(","))].join(",")
}
    console.log(removeDuplicate("a,b,b,c,d,e,c,f"))*/

    const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Alice" }, // duplicate
  { id: 4, name: "Charlie" },
  { id: 5, name: "Bob" }    // duplicate
];
// const uniqueUsers = [...new Map(users.map(user=>[user.name,user])).values()]
const seen = new Set()
const uniqueUsers = users.filter(user=>{
 if (seen.has(user.id)) {
    return false
 } else {
    seen.add(user.id)
 }
 return true
})

console.log(JSON.stringify(uniqueUsers))
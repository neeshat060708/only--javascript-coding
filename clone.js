function deepClone(obj){
    return JSON.parse(JSON.stringify(obj))
}
const original = {
    name: "Alice",
    age: 25,
    address: {
        city: "New York",
        zip: 10001
    },
    hobbies: ["reading", "gaming"]
};

const cloned = deepClone(original);

// Modify the clone to check if original remains unchanged
cloned.address.city = "Los Angeles";
cloned.hobbies.push("coding");

console.log("Original:",JSON.stringify (original));
console.log("Cloned:", JSON.stringify(cloned));
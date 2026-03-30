// count occurence
const fruits = ["apple", "banana", "apple"];

const result = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(result);
// { apple: 2, banana: 1 }

// Group by property
const users = [
  { name: "John", role: "admin" },
  { name: "Jane", role: "user" },
  { name: "Mike", role: "admin" }
];

const grouped = users.reduce((acc, user) => {
  if (!acc[user.role]) {
    acc[user.role] = [];
  }
  acc[user.role].push(user);
  return acc;
}, {});

console.log(grouped);

// convert array to object

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" }
];

const obj = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(obj);
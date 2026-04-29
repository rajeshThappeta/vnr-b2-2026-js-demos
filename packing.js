//Packing data (object)

let user = {
  username: "ravi", //property ( key : value)
  item: "pizza",
  amount: 200,
  isPremium: true,
};

// console.log(user);
// console.log(typeof user);

// //unpack the object
// console.log(user.username);
// console.log(user.item);
// console.log(user.amount);

//Special type of object(pack homogenous data)
let namesOfStundets = ["ravi", "suresh", "vikas"];
                     //  0          1       2

// console.log(namesOfStundets[0])
// console.log(namesOfStundets[1])
// console.log(namesOfStundets[2])


//Iteration (for-of loop)
for(let nameOfUser of namesOfStundets){
    console.log(nameOfUser)
}
 

//find the sum of marks
let marks=[90,20,40,60]
let sum=0

for(let mark of marks){
        sum=sum+mark
}
console.log(sum)



















// list of users
let usersList = [
  { name: "bhanu", age: 21 },
  { name: "manasa", age: 45 },
  { name: "vikas", age: 34 },
  { name: "bhavani", age: 23},
];


// console.log(usersList[0].age)
// console.log(usersList[1])
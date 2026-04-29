function orderFood(userObj) {
  console.log(" WELCOME ", userObj.username);

  // if order amount greater than 500 or premium status is true
  // then its eligible for free delivery
  if (userObj.amount >= 500 || userObj.isPremium == true) {
    console.log("You eligible for free delivery");
  }
  //otherwise delivery charges will be added
  else {
    console.log("Delivery charges will be added to this order");
  }

  console.log("Order placed successfully");
}

// List of Users
let usersList = [
  { username: "ravi", item: "pizza", amount: 200, isPremium: true },
  { username: "vikas", item: "biryani", amount: 500, isPremium: false },
  { username: "bhanu", item: "water", amount: 500, isPremium: false },
  { username: "mahesh", item: "rice", amount: 200, isPremium: true },
];

// itearte list of users and place ordet for each
for (let userObj of usersList) {
  orderFood(userObj);
}


for(let index=0;index<2;index++){

}
//data name of user, item, amount, isPremium
const username = 'ravi'
let item = "pizza";
let amount = 300;
let isPremium = true;

console.log(" WELCOME ", username)

// if order amount greater than 500 or premium status is true
// then its eligible for free delivery
if (amount >= 500 || isPremium == true) {
  console.log("You eligible for free delivery");
}
//otherwise delivery charges will be added
else {
  console.log("Delivery charges will be added to this order");
}

console.log("Order placed successfully");


// = assignment operator     a=10
// == equal to operator   a==b
// === strict equal to operator 
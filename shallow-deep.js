let user={
    id:100,
    name:"bhanu",
    age:30,
    address:{
        city:'hyd',
        pincode:89898
    }
}



//create copy(shallow copy)
//let copyUser={...user}
//Deep copy
let copyUser=structuredClone(user)



//check
user.name='vikas'
user.address.city="vizag"

console.log("user :",user)
console.log("copy user :",copyUser)
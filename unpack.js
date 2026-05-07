
//Destructuring(unpacking)

let numbers=[10,20,30]

//unpack
let [a,b,c]=numbers
console.log(a)// number[0]
console.log(b)//number[1]
console.log(c)


let user={
    id:100,
    name:"vikas",
    age:21,
    address:{
        city:'hyd',
        pincode:78975
    }
}

//unpack
let {id,name,age,address:{city}}=user
console.log(id)
console.log(name)
console.log(age)
//user.address.city --->city
console.log(city)
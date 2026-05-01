// Primitive type(number,string,boolean)
let data=100

    //create copy
    let copyData=data
    // console.log("Data :",data)
    // console.log("Copy data: ",copyData)

    //check
    data=200
    // console.log("Data :",data)
    // console.log("Copy data: ",copyData)


// Referrence types (object)
let user={
    uno:100,
    name:"vikas"
}

    //create copy of user
    //let copyUser=user//wrong
    let copyUser={...user}
    console.log("User :",user)
    console.log("Copy User :",copyUser)

    //check
    user.name="bhanu"
    console.log("User :",user)
    console.log("Copy User :",copyUser)

    let arr=[10,20,30]
    let copyArr=[...arr]
    
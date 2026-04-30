//add property
//delete property
//update property

let student = {
  rollNo: 100,
  name: "vikas",
};


// dynamic addition of a property
student.age=21

// dynamic deletion of a property
delete student.name

//dynamic update
student.rollNo=200

console.log(student)





let user={
    id:100,
    name:"manasa",
    age:28,
    mobile:9999999,
    city:'hyd'
}


//Iterate an object(for-in loop)
for(let v in user){
    console.log(v," is ",user[v])
}
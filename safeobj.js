//extract properties of object in safe manner(optional chaining,nullish coalescing)

const user={
    id:100,
    name:'ravi',
    skills:['react','angular','node']
}


//access properties
console.log(user.id)


//delete skills
//delete user.skills

console.log(user.skills?.length??"Skills not existed")
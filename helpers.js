let obj={
    a:10,
    b:20,
    address:{
        city:'hyd',
        street:'kphb'
    }
}


// Helper methods
let keys=Object.keys(obj) //['a','b']
console.log(keys)
let vals=Object.values(obj) //[10,20]
console.log(vals)


let lengthOfObj=Object.keys(obj.address).length
console.log(lengthOfObj)

// object - datatype
// Object - Helper constructor

let test="hello"

let employee={
    eno:100,
    name:'ravi',
    age:24,
    basic:30000,
    skills:['react','angular','nodejs'],
    address:{
        city:"hyderabad",
        pincode:500085
    },
    //method(member function)
    calculateSalary:function(){
        console.log(this.name)
        console.log(test)
        let hra=this.basic*15/100;
        let da=this.basic*10/100
        let salary=this.basic+hra+da
        return salary
    }

}



console.log(employee.address.city)


//get salary
let salary=employee.calculateSalary()
console.log(salary)






console.log(employee.mobile)



//salary=basic+hra(15% of basic)+da(10% of basic)
//call
let result1=findSum1(100,200)
console.log(result1)

//function declaration
function findSum1(a, b) {
  return a + b;
}



//function expression
let findSum2=function (a,b){
    return a+b
}


//call
let result2=findSum2(10,20)
console.log(result2)

//arrow function( simplification of a function)
let findSum3= (a,b)=> a+b
    


//call
let result3=findSum3(10,20)
console.log(result3)




// comapre 2 numbers
let compare=function(a,b){
    if(a>b){
        return "a is big"
    }else if(a===b){
        return "both are equal"
    }else{
        return "b is big"
    }
}

let r=compare(20,20)
console.log(r)



let compare1=(a,b)=>{
    if(a>b){
        return "a is big"
    }else if(a===b){
        return "both are equal"
    }else{
        return "b is big"
    }
}
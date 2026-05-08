
// default valued parameter
function findSum(a=0,b=0){
    return a+b
    
}


let sum=findSum(10,20)
// console.log(sum)



//Rest parameter
function sumOfAll(...a){
    
    let sum=a.reduce((ac,element)=>ac+element)
    console.log(sum)
}



//call
sumOfAll(10,20)


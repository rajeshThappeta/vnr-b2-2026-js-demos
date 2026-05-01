const greet=(name,action)=>{
   let message=action(name)
   console.log(message)
}


//call
greet("Ravi",function(name){
    return "Good morning "+name
})


greet("Ravi",function(name){
    return "Happy Bday "+name
})
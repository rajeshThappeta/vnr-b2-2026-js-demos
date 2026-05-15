console.log("statement-1")

//blocking operation(sync)
//for(let a=1; a<10000000000;a++){}
// blocking operation(async)
setTimeout(() => {
    console.log("hello")
}, 7000);


console.log("statement-2")
console.log("statement-3")
console.log("statement-4")
console.log("statement-5")

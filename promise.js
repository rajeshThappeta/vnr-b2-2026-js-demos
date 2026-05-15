// Promise
// Create Promise      Consuming promise
//  Me                      my frnd
// You                      father

// pending -----> fulfilled or rejected
// Asynchronous operation--->creates and returns promise obj

// reading data from a file
import fs from 'fs/promises'

// function getDataFromTextFile(){
//     fs.readFile('./sample.txt')
//     .then(data=>console.log(data.toString()))
//     .catch(error=>console.log("error is ",error))
// }

// async & await
async function getDataFromTextFile(){
     let data= await  fs.readFile("./sample.txt")
     console.log(data.toString())
}




//append data to file
async function addContentTpFile(){
    let data=await fs.appendFile("./sample.txt","This is another new content")
    getDataFromTextFile()
}

addContentTpFile()



function findSum(a,b){
    return a+b;
}

console.log("Sum is ",findSum(10,20))
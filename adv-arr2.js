//Test data

const orderAmounts = [250, 1200, 500, 50, 800, 1500];

const students = [
  { name: "Bhanu", marks: 28, subject: "Math" },
  { name: "Anita", marks: 76, subject: "Science" },
  { name: "Kiran", marks: 45, subject: "English" },
  { name: "Sneha", marks: 32, subject: "Math" },
  { name: "Arjun", marks: 90, subject: "Science" },
];


//FILTER(selection)
    // Find all orders beween 200 and 1200 ---> [250,500,800]
    let result1=orderAmounts.filter(order=>order>200 && order<1200)
    //console.log(result1)

    //Get all students who passed (marks >= 35)
    let passedStudents=students.filter(stdObj=>stdObj.marks>=35)
    //console.log(passedStudents)

    //Get all students who failed
    let failedStudents=students.filter(stdObj=>stdObj.marks<35)
    //console.log(failedStudents)

    //Get students who belong to Math subject
    let mathStudents=students.filter(stdObj=>stdObj.subject==="Math")
    //console.log(mathStudents)










//MAP(Read values or change value)
    // Give Rs 100 discount on each order
    let discoutPrices=orderAmounts.map(order=>order-100)
   // console.log(discoutPrices)

    // Give 100 discount for the orders above 500
    let specialDiscoutPrices=orderAmounts.map(order=>{
        if(order>500){
            return order-100
        }else{
           return order
        }
    })
    //console.log(specialDiscoutPrices)

  

    //Get only student names  ---> ['ravi',......]
    let names=students.map(stdObj=>stdObj.name)
    console.log(names)

    //Add 5 grace marks to every student //[ {},{}]
    let updatedStudents=students.map(stdObj=>{
        return {...stdObj,marks:stdObj.marks+5}
    })
    console.log(updatedStudents)


    //{...stdObj,marks:stdObj.marks+5} ==> { name: "Bhanu", marks: 28, subject: "Math",marks:33 }

 // { {}}





//find()
    // find the order amount  700
    let result=orderAmounts.find(order=>order===700)
    
    if(result===undefined){
        console.log("Element not found")
    }else{
        console.log("element found")
    }

    //find student who got marks 32
    let stdData=students.find(stdObj=>stdObj.marks===32)
    console.log(stdData)




//findIndex()
    //find index of element 500
    let index=orderAmounts.findIndex(order=>order===700)
    console.log(index)





//reduce()

    // Find total marks of all students
    let sumOfMarks=students.reduce((acc,stdObj)=>acc+stdObj.marks,0)
                                //   0  {}         0  +   76=76
                                //   76  {}         
            console.log(sumOfMarks)

    // Find average marks of class
    let averageMarks=sumOfMarks/students.length;

    // Find the sum of orders

    // FInd the smallest order amount
    

    // Find the big order amount











let marks=[90,10,40,70]

//find sum of marks - 210
let sum=marks.reduce((accumulator,element)=>accumulator+element) 
                //      90          10          90+10=100
                //      100         40          100+40=140
                //      140         70          140+70=201
                //      210
//console.log(sum)


//find smallest mark
let small=marks.reduce((accumulator,element)=> accumulator<element?accumulator:element)
                //          90      10              90<10 false
                //          10      40              10<40 true
                //          10      70              10<70 true
                //          10
//console.log(small)
// condition ? expr-1 : expr-2
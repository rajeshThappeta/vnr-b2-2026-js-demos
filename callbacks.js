
// Callback function - A function send as arg to another function

//grade calculator
const calculateGrade=function(marks,callback){
    let grade;

    if(marks>=90){
        grade="A"
    }else if(marks>=70){
        grade="B"
    }else{
        grade="Fail"
    }

    //action
    callback(grade)
    
}

//Teacher-1(Get the grade and print to console)
calculateGrade(95,function(grade){
    console.log("Grade :",grade)
})


// Teacher-2 ( Add these grade to a list)
calculateGrade(76,function(grade){
    let list=[]
    list.push(grade)
    console.log("List :",list)
})

//Teacher-3(Send personal msg)
calculateGrade(97,function(grade){
    if(grade==="Fail"){
        console.log("Please meet me in dept")
    }else{
        console.log("Congratulations")
    }
})
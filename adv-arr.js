//Filter

// filter marks greater than 60 [90,67,98,78]
// old version
// let result=[]

// for(let mark of marks){
//     if(mark>60){
//         result.push(mark)
//     }
// }

// console.log(result)

let marks = [90, 45, 34, 67, 98, 78, 56];

//Filter(>60)
let result1 = marks.filter((element) => element > 60);
console.log(result1);

//Filter(between 50 and 75)
let result2 = marks.filter((element) => element > 50 && element < 75);
console.log(result2);

//Map(modifying data)
let result3 = marks.map((element) => element + 10);
console.log(result3);

// add 10 for the marks below 30 and 20 for the rest
let result4 = marks.map((element) => {
  if (element < 30) {
    return element + 10;
  } else {
    return element + 20;
  }
});

console.log(result4);


// let numbers=[10,20,30,40];
// let results=numbers.every(nums=>nums>0);
// console.log(results);

// let number=[10,-5,30];
// let result=number.every(num=> num>0);        // one of condition is false then false
// console.log(result);                         // all element must pass

// let numbers=[1,3,5,8,10];
// let eresult=numbers.find(nums=>nums%2===0);
// console.log(eresult);

// let number=[1,3,5];
// let result=number.find(num=>num%2===0);
// console.log(result);

// let students=[
//     {name:"Ayush",marks:35},
//     {name:"Hitakshi",marks:80},
//     {name:"Manish",marks:90},
// ]
// let topper=students.find(student=>student.marks>75);
// console.log(topper);

// let numbers=[1,3,5,8,10];
// let eresult=numbers.findIndex(nums=>nums%2===0);
// console.log(eresult);

// let number=[1,3,5];
// let result=number.findIndex(num=>num%2===0);
// console.log(result);

let students=[
    {name:"Himanshu",marks:60},
    {name:"Shreya",marks:80},
    {name:"Nityam",marks:90},
]
let index = students.findIndex(student=>student.marks>75);
console.log(index);
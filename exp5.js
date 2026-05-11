// //For loop
// console.log("For loop");
// for(let i=1; i<=10; i++){
//     console.log(i);
// }
// //While loop
// console.log("While loop")
// let j=10;
// while(j>0){
//     console.log(j);
//     j--;
// }
// console.log();
// //Do...while loop
// console.log("Do While loop");
// let k = 2;
// do{
//     console.log(k);
//     k=k+2;
// }while(k<=20);
// console.log();
// //For...in loop
// console.log("For...in loop");
let data = {
    name: "Mahi",
    age: 20,
    course: "Cse",
    roll_no: 987654,
};
for (let info in data){
    console.log(info+" : "+ data[info])
}
console.log();
//For...of loop
console.log("For...of loop");
let nums=[15,30,45,80,98];
for (let digs of nums){
    console.log(digs);
}
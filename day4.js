// function greet(name){
//     console.log("Hello",name);
// }
// greet("Computer Science");  //COMPUTER SCIENCE
// greet();  //Hello IS undefined


// function student(details){
//     console.log("Name:",details.name);
//     console.log("Roll No.:",details.roll);
//     console.log("Course:",details.course);
// }
// //function call
// student({
//     name:"Smile",
//     roll:101,
//     course:"BTech"
// });


// function greet(name,msg="Good Morning "){
//     console.log(msg+""+name);
// }
// greet("Vaibhav ");
// greet("Vaibhav ","Welcome ");


// function add(){
//     let sum=0;
//     for(let i=0;i<arguments.length;i++){
//         sum+=arguments[i];
//     }
//     return sum;
// }
// console.log(add(10,20,45,25))


// function add(...numbers){
//     let sum=0;
//     for(let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20))


// function update(val){
//     val=50;
// }
// let x=10;
// update(x);
// console.log(x);    //10


// function updateArray(arr){
//     arr.push(4);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums); //[1,2,3,4]


// function factorial(n){
//     if (n==1){
//     return 1; //base condition
// }
// return n*factorial(n-1);
// }
// console.log(factorial(5))


function fib(n){
    if(n<=1) return n;
    return fib(n-1)+fib(n-2)
}
console.log(fib(6))
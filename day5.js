// function greet(name, callback){
//     console.log("Hello "+name);
//     callback();
// }
// function sayBye(){
//     console.log("Good bye!");
// }
// greet("Smile",sayBye);

// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner; 
// }
// let counter=outer();
// counter();//1
// counter();//2
// counter();//3

// function counter(){
//     let count=0;  //private variable
//     return{
//         increment: function(){
//             count++;
//             console.log(count);
//         },
//         decrement: function(){
//             count--;
//             console.log(count);
//         }
//     };
// }   
// let c=counter();
// c.increment();//1
// c.increment();//2
// c.increment();//3
// c.decrement();//2
// console.log(c.count);//undefined

// function greetfactory(greeting){
//     return function(name){
//         console.log(greeting+" , "+name);
//     };
// }
// let sayHello=greetfactory("Hello");
// let sayhi=greetfactory("Hii")
// sayHello("Angad");
// sayhi("Bharvi");

// function createmultiply(multiplier){
//     return function(numbers){
//         return numbers*multiplier
//     };
// }
// let double=createmultiply(2);
// let fourtime=createmultiply(4);
// console.log(double(3));//6
// console.log(fourtime(5))//20

// let number=[1,2,3,4,5];
// let square=number.map(num=>num*num);
// console.log(square)

// let names=["shoryaa","angel","jagjeet"];
// let upperNames=names.map(namee=>namee.toUpperCase());
// console.log(upperNames)

// let numbers=[1,2,3,4,5];
// let evenno= numbers.filter(num=>num%2===0);
// console.log(evenno)

// let marks=[35,46,78,98,89];
// let passed=marks.filter(mark=>mark>=40);
// console.log(passed);

// let students=[
//     {name:"Mohak",marks:89},
//     {name:"Chirag",marks:93},
//     {name:"Kirti",marks:35},
// ];
// let topstudent=students.filter(student=>student.marks>80);
// console.log(topstudent)

// setTimeout(function(){
//     console.log("Hello after 3 seconds");   //simple delay
// },3000);
// setTimeout(()=>{
//     console.log("Welcome Dear!");
// },2000);

// let timer=setTimeout(()=>{
//     console.log("This will not run");
// },5000);
// clearTimeout(timer);


let numbers=[20,50,77,97,88];
//map
let square=numbers.map(num=>num*num);
console.log("Squares:",square);
//filter
let even=numbers.filter(num=>num%2==0);
console.log("Even Number:",even);
//reducr
let greatest=numbers.reduce((max,num)=>max>num?max:num,numbers[0]);
console.log("Greatest number:",greatest);
//settimeout
setTimeout(()=>{
    console.log("this message print after 5 seconds")
},5000);
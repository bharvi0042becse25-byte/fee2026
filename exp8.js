// Arrow function
let multiply = (a,b)=>{
    return a*b;
};
const sub = (x,y)=>{
    return y-x;
}
// setTimeout timer (runs after 2 seconds)
setTimeout(()=>{
    console.log("Multiple:", multiply(5,8));
},8000);

console.log("Subtraction:", sub(2,20));
// Demonstrating lexical 'this'
const person={
    name:"Shruti",
    normalfunc: function(){
        console.log("Normal Function using this.name:",this.name);
    },
    arrowfunc: ()=>{
        console.log("Arrow Function using this.name:",this.name);
    }
};
person.normalfunc();
person.arrowfunc();

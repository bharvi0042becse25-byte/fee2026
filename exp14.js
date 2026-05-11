//Array methods
let numbers=[1,2,3,4,5];
numbers.push(9);
console.log("After push:", numbers);
numbers.pop();
console.log("After pop:", numbers);
numbers.unshift(8);
console.log("After unshift:", numbers);
numbers.shift();
console.log("After shift:", numbers);
//length of array
console.log("Array Length:",numbers.length);

//Object methods
let student={
    name:"Bharvi",
    roll_no:8765,
    course:"BE CSE",
};
console.log("Object keys:",Object.keys(student));
console.log("Object values:",Object.values(student));
console.log("Object key value pairs:",Object.entries(student));

//Destructing
let a = 10;
let b = 20;
console.log("Before Swapping:");
console.log("a =", a);
console.log("b =", b);
[a, b] = [b, a];
console.log("After Swapping:");
console.log("a =", a);
console.log("b =", b);

// JSON stringify
const jsonData = JSON.stringify(student);
console.log("JSON String:", jsonData);
// JSON parse
const parsedData = JSON.parse(jsonData);
console.log("Parsed Object:", parsedData);
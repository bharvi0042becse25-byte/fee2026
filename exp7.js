// Function declaration (hoisting works)
calls();
function calls(){
    console.log("Hello! from function declaration");
}
calls();  //we can call both before and after function
// Function expression (hoistinng not working)
let call_hi = function(){
    console.log("Hi! from function expression");
}
call_hi();   //calling after function
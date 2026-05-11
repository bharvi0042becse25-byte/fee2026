//Recursive Factorial
function fact(n){
    if(n==1 || n==0){
        return 1;
    }
    else {
        return n*fact(n-1);
    }
}
console.log("factorial using Recursion:",fact(5));

//Lambda function
const factorial=(n)=>{
    if(n==1||n==0){
        return 1
    }
    else{
       return n*factorial(n-1);
    }
}
console.log("factorial using Lambda Function:",factorial(4));
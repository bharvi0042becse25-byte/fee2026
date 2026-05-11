function greet(say="Hello"){
    console.log(say+" Bharvi!!");  //Default parameter
}
greet();                      //without argument
greet("Good Morning");        //with argument

function discounted(price,discount=price*50/100){
    return price-discount;
}
console.log(discounted(100));     //default using expression

function multiply(...number){              
    return number.reduce((result,num)=>result*num,1);            
}
console.log(multiply(1,2,3,4,5));  // rest operator


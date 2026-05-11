//Call by value
function changenum(x){
    x=x+10;
    console.log("Inside value:",x);
};
let num=20;
console.log("Before function call:",num);
changenum(num);
console.log("After function call:",num);

//Call by reference
function changeobj(obj){
    obj.name="Bharvi";
    obj.roll_no=8987;
    console.log("Inside Object: ",obj);
};
let student={
    name:"Smile",
    roll_no:8987,
};
console.log("Before calling function: ",student);
changeobj(student);
console.log("After calling function: ",student);
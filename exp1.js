var p = 45;
console.log("Value of p:",p);
let q = 90;
console.log("Value of q:",q);
const c = 80;
console.log("Value of c:",c);
p = 40;
console.log("Updated value of p:",p);
var p = 20;
console.log("Variable can be redeclared p:",p);
q = 85;
console.log("Updated value of q:",q);
//value of const cannot be updated
function demo(){
    var r = 60;
    let s = 50;
    const t = 100;
    console.log("value of r,s and t are",r,",",s,"and",t);
    r=70;
    s=55;
    console.log ("Updated values of r and s are",r,"and",s);
}
demo();
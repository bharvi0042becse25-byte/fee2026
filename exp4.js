// If / Else if / Else
let number = 28;
if (number == 0){
    console.log("The number is zero!!");
}
else if (number>0){
    console.log("The number is positive.");
}
else{
    console.log("The number is negative.");
}
// Switch
let marks=90;
switch(true){
    case (marks>80):
        console.log("Grade A");
        break;
    case (marks>70):
        console.log("Grade B");
        break;
    case (marks>60):
        console.log("Grade C");
        break;
    case (marks>50):
        console.log("Grade D");
        break;
    case (marks>40):
        console.log("Grade E");
        break;
    default:
        console.log("Fail (F)")
}


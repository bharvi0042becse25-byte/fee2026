//Creating Object
let information = {
    name:"Neha",
    age:25,
    roll_no:987123,
    course: "CSE",
}
//Access properties
console.log("Name:",information.name);         //Dot notation
console.log("Roll_no.:",information.roll_no);
console.log("Age:",information["age"]);          //Bracket notation
console.log("Course Name:",information["course"]);
//Dynamic properties
information.city="Tohana";                       //Adding dynamic property
information["hobby"]="reading books";
console.log("Updated information(object):-");   // displaying all 
console.log(information);
information.age = 24                           // changing property
delete information.hobby;                       // deleting proprty
//Final result
console.log("Final information(object):");
console.log(information)

//String data type
let name="Noor";
let subject="JavaScript";
console.log("Student Name:",name);
console.log("Subject:",subject);
//Number data type
let marks=85;
let percentage=85.0;
console.log(name,'Marks:',marks);
console.log('Percentage:',percentage)
//Boolean data type
let ispassed=true;
console.log('Is Student Passed?',ispassed);
//Undefined data type
let result;
console.log('Result:',result);
//Null data type
let attendance=null;
console.log('Attendance:',attendance);
//Object data type
let student={
    student_name:"smile",
    student_rollno:251042,
    course:"BE CSE",
    isPresent:true
};
console.log(student);
console.log("Name:",student.student_name);
//Array data type
let subjects=['Maths','Physics','JavaScript'];
console.log(subjects);
console.log("First subject:",subjects[0]);
//Symbol data type
let id=Symbol("Student_id");
console.log(id);
//BigInt data type
let bigNumber=123456678998765n;           // n is imp in BigInt ex 10n+20n=true  10n+20=false
console.log(bigNumber);
//Check data type using (typeof)
let value=10;
console.log(typeof value);                  

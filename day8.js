// let students ={
//     name:"Pulkit",
//     age:25,
// };
// console.log(students["name"]);
// // let key="age";
// // console.log(students[key]);
// let person={
//     "Full name": "Bhavya Singh",
// };
// console.log(person["Full name"]);
// students["marks"]=90;
// students["age"]=26;
// console.log(students.marks);
// console.log(students);
// console.log(students["age"]);

// let student={};
// let prop="age";
// student[prop]=22;
// console.log(student);

// let keyname="marks";
// let student={
// name:"Aman",
// [keyname]:90 //dynamic property
// };
// console.log(student);

// let students=[
//     {name:"Himanshu",marks:60},
//     {name:"Shreya",marks:80},
//     {name:"Nityam",marks:90},
// ];
// console.log(students[0].name);//Acess
// students[1].marks=85;//update
// students[2].grade="A";//add
// console.log(students);
// delete students[0].marks;
// console.log(students);

// let num=[10,20,30];
// let[a,b,c]=num;
// console.log(a);
// console.log(b);
// console.log(c);

// let number=[10,20,30];
// let[x,,y]=number;
// console.log(x);
// console.log(y);

// let numbsers=[40,50,60];
// let{ [0]:p , [2]:q}=numbsers;
// console.log(p);
// console.log(q);

// const numbers=[10,20,30,40,50,60,70,80];
// const[a,b,...rest]=numbers;
// console.log(a);
// console.log(b);
// console.log(rest);

// let firstname="Alan";
// let lastname="Turing";
// //Destructing
// [firstname,lastname]=[lastname,firstname];
// console.log(firstname,lastname);

// let person={name:"Alice",age:25,city:"London"};
// let{name , age}=person;
// console.log(name);
// console.log(age);

// let student={name:"Jatin",marks:90};
// let{name:studentname,marks:score}=student;
// console.log(studentname);
// console.log(score);

// let student={
//     name:"Akshay",
// };
// let{name,marks=60}=student;
// console.log(name);
// console.log(marks);

// const marks={
//     section1:{alpha:15,beta:16},
//     section2:{alpha:-31,beta:19}
// };
// const{section1:{alpha: alpha1,beta:beta1}}=marks;
// console.log(alpha1,beta1);

// let student={
//     name:"Ritik",
//     adress:{city:"Delhi",pincode:110001}
// };
// let{adress:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);

// let student={
//     name:"Aman",
//     marks:90,
//     age:30,
// };
// let{name,...rest}=student;
// console.log(name);
// console.log(rest);

// let obj={name:"John",age:30};
// let jsonstring=JSON.stringify(obj);
// console.log(jsonstring);

// let jsondata='{"name":"John","age":30}';
// let obj=JSON.parse(jsondata);
// console.log(obj.name);
// console.log(obj.age);


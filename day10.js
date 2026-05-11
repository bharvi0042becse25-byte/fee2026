// let arr=[10,5,4,1];
// arr.sort((a,b)=>a-b);  //Ascending
// console.log(arr);

// arr.sort((a,b)=>b-a);  //Descending
// console.log(arr);

// let arr=[1,2,3,4];
// arr.sort(()=>Math.random()-0.5);
// console.log(arr);

// console.log(Math.min(10,5,20));
// let arr=[10,5,20];
// console.log(Math.min(...arr));

// console.log(Math.max(10,5,20));
// let arr=[10,5,20];
// console.log(Math.max(...arr));

// // home made min
// function mymin(arr){
//     let min=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if (arr[i]<min){
//         min=arr[i];
//         }
//     }
//     return min;
// }
// console.log(mymin([10,20,5,15]));

// //homemade max
// function mymax(arr){
//     let max=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if (arr[i]>max){
//         max=arr[i];
//         }
//     }
//     return max;
// }
// console.log(mymax([10,20,5,15]));

// let arr=[1,2,3];
// let result=arr.flatMap(x=>[x,x*2]);
// console.log(result);
// let result=arr.map(x=>x*2);
// console.log(result);
// arr.forEach(x=>console.log(x*2));

// let arr=[1,2,3];
// let newarr=arr.with(0,99);
// console.log(newarr);

// let arr=["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);
// }
// for(let [i,val] of arr.entries()){
//     console.log(i,val);
// }

// let arr=[10,20,30,5];
// console.log(arr.every(a=>a>5));

// let arr=[10,20,30,5];
// console.log(arr.some(a=>a>5));

// let str="ABC";
// let arr=Array.from(str);
// console.log(arr);

// let arr=[1,2,3,4];
// let sum=arr.reduce((acc,x)=>acc+x,0);
// console.log(sum);

// let ar=["A","B","C"];
// let res=ar.reduceRight((acc,x)=>acc+x);
// console.log(res);

// let arr=[10,20,30];
// let result=arr.filter(x=>x>20);
// console.log(result);

//iteration m foreach reduce reduceright new array m change honge original array nhi krte change


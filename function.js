//functions in js
//function without parameters
function showmsg(){
    console.log("welocome to js functions");
}showmsg();
//function with parameters
function addnums(a,b){
    console.log("sum is:" +(a+b));
}
addnums(10,20);
//how to return values from functions
function mulnums(a,b){
    return a*b;
}
let result = mulnums(5,6);
console.log(result);
//new functions syntax for ES6 - arrow functions
const arrowdemo = () => {
    console.log("this is arrow function");
}
arrowdemo();
//arrow function with parameters
const sumnums = (a,b) => {
    console.log("sum is:" +(a+b));
}
sumnums(10,20);
//printing values of a,b using arrow function
//rest parameters
 const nums = (a,b,...c) => {
    console.log("a:"+a,"b:"+b,"c:"+c);
 }
 nums(10,20,30,40,50)
 //default parameters
 const addnumss = (a,b=20) => {
    console.log(a+b);
 }
 addnumss(10,50);
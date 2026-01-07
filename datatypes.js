//datatypes in javascript
var empid = 1001; // number
console.log(typeof empid);
var esalary = 45000.99; //number
console.log(typeof esalary);
var ephn = 7993609927; //number
console.log(typeof ephn);
var ename = "baji" //string
console.log(typeof ename);
var pemp = false; //boolean
console.log(typeof pemp);
var mbenfits; //undefined
console.log(typeof mbenfits);
var pf = null; //object
console.log(typeof pf);
var empdesg = ["HR","developer","manager"] //object
console.log(typeof empdesg);
var cusinfo = { //object
    cid:3001,
    cname:"baji"
};
console.log(typeof cusinfo);
//advance datatypes(ES6)
var tcsturnover = BigInt(663384263627628364); //bigint
console.log(typeof tcsturnover);
var pname = Symbol("sumsung"); //undefined
console.log(typeof panme);
var pname1 = Symbol("sumsung"); //undefined
console.log(typeof panme1);
console.log(pname == pname1); //false
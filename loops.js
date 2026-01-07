// loops in js
//for loop
for (let i=1;i<=10;i++){
    console.log("i value is" +i);
}
//while loop
let j = 1;
while(j<=10){
    console.log("j valu is" +j)
    j++;
}
//do while loop
let n = 1;
do{
    console.log("n value is",+n);
    n++;
}while(n <= 10);
//new loops in advance js(ES6)
//for-of,for-in
//these loops are used to work with iterations(string,array,object)
let pname = ["realme","sumsung","iphone","pixel"];
for(let names of pname){
    console.log(names);
}
let empinfo={
    eid:1001,
    ename:"baji",
    esal:30000
}
for(let info in empinfo){
    console.log(empinfo[info]);
}
//if we need to access array we use for-of
//if we need to access object we use for-in
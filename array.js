//arrays in js
let pnames = ["realme","iphone","sumsung","pixel"];//literal syntax
let prices = new Array(20000,30000,40000,50000);//object syntax
//to get values
console.log(pnames[2]);
for (let names of pnames){
    console.log(names);
}
//for each method
let productNeeds = pnames.forEach((val) => {
    console.log(val);
});
//to add values in array
//push method,unshift,splice methods use to add arrays
//push->to add a element in array
pnames.push("poco");
console.log(pnames);
//unshift-> to add elements at first place in array
pnames.unshift("oppo");
console.log(pnames);
//splice-> to add elements at specfic index
pnames.splice(2, 0, "nothing", "oneplus");
console.log(pnames);
//to ramove elements in array
//pop,shift,splice
//pop-> to remove last element
pnames.pop();
console.log(pnames);
//shift-> to remove first element
pnames.shift();
console.log(pnames);
//splice-> ro remove at specfic element
pnames.splice(2,1);
console.log(pnames);
//to get portion of array values
//slice method
console.log(pnames.slice(2,4));
console.log(pnames.slice(-4,-2));
//to sort
prices.sort();
console.log(prices);
//to print reverse
prices.reverse();
console.log(prices);
//to update
pnames[2]="vivo";
console.log(pnames);
//to concat
let pnames1=["oppo","oneplus"];
console.log(pnames.concat(pnames1));
//spread operator
let brands = [...pnames,...pnames1];
console.log(brands);
//array advanced methods in ES6
//reduce method
let sum = prices.reduce((tot, val) => {
    return tot + val;
});
console.log(sum);
//map method
let offerPrice = prices.map((val) => {
    return val - 4000;
});
console.log(offerPrice);
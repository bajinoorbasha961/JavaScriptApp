//objects in js
const movieinfo = {
    moviename:"akanda 2",
    heroname:"balaya",
    directorname:"boyapati"
}
//how to get properties
console.log(movieinfo.heroname);
console.log(movieinfo["directorname"]);
for(let info in movieinfo){
    console.log(movieinfo[info]);
}
//adavance object methods ES6+
//to get only keys
//object.keys
Object.keys(movieinfo).forEach((key) => {
    console.log(key)
})
//to get only values
//object.values
Object.values(movieinfo).forEach((val) => {
    console.log(val)
})
//to get both keys and values
//object.entries
Object.entries(movieinfo).forEach((entry) => {
    console.log(entry[0] + ":" + entry[1])
})
//for of
for(let [info,infoval] of Object.entries(movieinfo)){
    console.log(info +" "+ infoval)
}
//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const order = {
    products:[
        {pid:1001,pname:"drone",pprice:2000},
        {pid:1002,pname:"AC",pprice:30000}
    ],
    shippingaddress:{
        area:"vadlamudi",
        pincode:522213
    },
    userinfo:{
        uid:1235,
        uname:"baji",

    }
}
console.log(order.userinfo.uname);

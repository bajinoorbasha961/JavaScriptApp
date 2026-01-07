//multiline strings
//using bickick
let info = `Welcome to IT,
Welcome to vignan,
Welcome to MERN stack`;
console.log(info);
//string interpolation
let firstName = "baji";
let lastName = "noorbasha";
console.log(`${firstName} ${lastName}`);
//array destructing
let pnames = ["realme","iphone","sumsung"];
let [brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo = {
    movie : "puspha2",
    hero : "alluarjun",
    director : "sukumar"
}
let {movie,hero,director} = movieinfo;
console.log(movie);
console.log(hero);
console.log(director);
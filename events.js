//event logic
function buttonResult() {
    alert("Hiiiii!");
}
let btrval = document.getElementById("demo");
btrval.addEventListener("click",buttonResult);
const button = () => {
    alert("hello");
}
let btr = document.getElementById("event");
btr.addEventListener("click",button);
//dynamic logic
let infoval = document.getElementById("info");
const mouseoverres = () =>{
    infoval.style.color = "blue";
}
const mouseoutres = () =>{
    infoval.style.color = "";
}
infoval.addEventListener("mouseover",mouseoverres);
infoval.addEventListener("mouseout",mouseoutres);
//on input logic
let inputval = document.getElementById("fname");
let paraval = document.getElementById("sample");
const oninputres = () =>{
    let inputinfo = inputval.value;
    paraval.textContent = inputinfo;
}
inputval.addEventListener("input",oninputres);
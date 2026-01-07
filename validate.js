//js validation
function validate() {
    let uname = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
//form validation logic
if (uname == ""){
    alert("boss plz enter username");
    return false
}
if(pass == ""){
    alert("boss plz enter password");
    return false
}
if(Pass.length<8 || pass.length>12){
    alert("password should be min 8,max 12");
    return false
}
return true
}
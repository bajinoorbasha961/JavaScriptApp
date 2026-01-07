//call back chaining
const stdDetails = ()=>{
    console.log("stdinfo");
    setTimeout(() => {
        let rollnums = [1,2,3,4];
        console.log(rollnums);
        setTimeout((rollnum) => {
            let data = {
                sname:"baji",
                qulification:"btech"
            }
            console.log(`studentname is ${data.sname} qualification is ${data.qulification}
                rollnumbers is ${rollnum}`);
        },2000,rollnums[1])
    },2000)
}
stdDetails();
//if we implemented logic with multiple callback there will be callback hell problem
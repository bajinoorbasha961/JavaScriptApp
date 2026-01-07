//promises demo
const movieRating = new Promise((reslove,reject) => {
    let rating = 4.5;
    if (rating>4){
        reslove("good movie")
    }
    else{
        reject("waste of your tym");
    }
}) 
// to call promises
movieRating.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result)
})
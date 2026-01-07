//async await
const movieRating = () => {
    return new Promise((resolve,reject) => {
        let rating = 4.5;
        if(rating>4){
            resolve("good movie");
        }
        else{
            reject("waste of your tym");
        }
    })
}
//to call promise with astnc await
const movieResult = async() => {
    try{
    const result = await movieRating();
    console.log(result);
    }
    catch(error){
        console.log(error);
    }
}
movieResult()
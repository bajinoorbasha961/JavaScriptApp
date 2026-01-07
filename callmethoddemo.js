//call method
const movieInfo = {
    moviedatails:function(rating,review)
    {
        return this.heroname+" "+this.villanname+" "+rating+" "+review;
    }
}
const bhahubali = {
    heroname:"prabash",
    villanname:"rana"
}
console.log(movieInfo.moviedatails.call(bhahubali,4.5,"goodmovie"));
//by using apply method
console.log(.94)
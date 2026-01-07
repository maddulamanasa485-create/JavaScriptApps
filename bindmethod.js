// bindmethod
const movieinfo = {
    heroname:"srinadh",
    heroniename:" radhika",
    moviedetails: function () {
        return this.heroname + " " +this.heroniename;
    }
}
const bahubali = {
    heroname:"prabhas",
    heroniename:"rana"
}
 const movieresult = movieinfo.moviedetails.bind(bahubali);
 console.log(movieresult());
//promises chaining demo 
const bookTicket = (msg) => {
    
    return new Promise((resolve, reject) => {
        resolve(msg+" ticket booked ");
    });
};
const getpopcorn = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg+"popcorn obtained ");
    });
 
};
const getcoke = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg+"ready with chilled coke ");
    });
 
};
//to execute
bookTicket().then((result)=>{
    return getpopcorn(result);
}).then((result)=>{
    return getcoke(result);
}).then((result)=>{
    console.log("wanna go to movie??"+result);
})
.catch((error)=>{
    console.log(error);
});
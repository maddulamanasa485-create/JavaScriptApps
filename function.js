//function in js
function showMessage() {
    console.log("welcome to js functions");
    }
    showMessage();
// function with parameters
function sumnums( a,b){
    console.log("sum is :" + (a + b));
}
sumnums(10,20);
// function with return value
function mulnums(c,d) {
    return c*d;
}
 let result = mulnums(5,10);
 console.log("product is:"+ result);
// new function syntax(ES6)
// arrow funtion
const arrowDemo = ( ) => {
    console.log("arrow funtion demo");
};
arrowDemo();
// arrow funtion with parameters
const addnums = (a,b)=>{
    console.log("addition is :"+(a+b));
};
 addnums(15,25);
 
 // in a simple way
const addnums1 = (a,b)=> a+b;
console.log(addnums1(5,10));
// arrowfuntion with areturn value
const mulnums1 = (a,b)=> a * b;
let res = mulnums1(4,6);
console.log("product is :" + res);

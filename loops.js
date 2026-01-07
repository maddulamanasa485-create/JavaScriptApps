//for loop
let i = 1
for(i=1;i<10;i++) {

}
//
//
//
//while loop
let j = 1;
while ( j <= 10){
    console.log("j value is :" +j);
    j++;
}
// do while
let k=1;
do{
    console.log("k value is :" +k);
    k++;
}while(k<=10);
//loops in advanced js(ES-6)
//for-in and for -of
// these loops are used to get data from iterables(array,object,string)
let prodnames = ["realme","samsung","redmi","oneplus"];
for(let names of prodnames){
    console.log(names);
}
let empinfo ={
    eid:1001,
    ename:"sri",
    esal:60000

};
for (let info in empinfo){
    console.log(empinfo[info]);
}
let clg ="vignan";
for (let char in clg) {
    console.log(clg[char]);
}
let COLLAGE="VIGNAN";
for (let char of COLLAGE){
    console.log(char);
}


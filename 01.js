//datatypes in javascript
var empid = 2001;
console.log(typeof empid); //number
var esalary = 49000.99;
console.log(typeof esalary);
emobilenumber = 9885645252;
console.log(typeof emobilenumber);
var ename = "manasa";
console.log(typeof ename);
var pemp = false;
console.log(typeof pemp);
var pf = null;
console.log(typeof pf);
var esi;
console.log(typeof esi);
var empdesig = ["hr", "developer", "manager"];
console.log(typeof empdesig);
var  customerinfo = {
    cid:1001,
    cname:"manasa",
    caddress:"guntur",
};
console.log(typeof customerinfo);

// ES-6 New datatypes
var tcsturnover = BigInt(102321318028301283012309758534672345);
console.log(typeof tcsturnover);
var pname = Symbol("realme");
var pname1 = Symbol("realme");
//console.log(typeof pname);
console.log(pname === pname1);
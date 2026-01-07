//this keyword is used  to represent  a cerrent object

const employinfo = {
    firstname : "manasa",
    lastname :"maddula",
    empdetails:function() {
        return this.firstname +" "+this.lastname;
    }
}
console.log(employinfo.empdetails());
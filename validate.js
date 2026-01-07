
//validation logic
function validate() {
  //request data gathering logic
  let uname = document.getElementById("usernamee").value;
  let pswd = document.getElementById("pswd").value;
  //validation logic
  if (uname == "") {
    alert("please enter username");
    return false;
  }
  if (pswd == "") {
    alert("please enter password");
    return false;
  }
  if(pswd.lenght < 8 || pswd.lenght > 12) {
    alert("password should be minimum 8 characters and maximum 12 chars");
  return false;  
  }
if(RegExp.test(pswd)){
    alert("password")
}
  return true;
}
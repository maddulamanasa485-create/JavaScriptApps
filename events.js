function buttonresult() {
    alert("HI");
    }
let btnvalue=document.getElementById("demo");
btnvalue.addEventListener("click",buttonresult);
// click logic with arrow funtion
const buttonresult1 = () => {
    alert("HEllo");
}
    
let btnvalue1=document.getElementById("info");
btnvalue1.addEventListener("click",buttonresult1);
//mouse over mouseout logic
let h2value = Document.getElementById("sample");
const mouseoverlogic = () => {
    h2value.style.color = " sky blue";
}
const mouseoverlogic = () => {
    h2value.style.color = "";
}
h2value.addEventListener("mouseover",mouseoverlogic);
h2value.addEventListener("mouseout",mouseoverlogic);
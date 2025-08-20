const numberbox = document.getElementById("numberbox");
const tofah = document.getElementById("tofah");
const tocel = document.getElementById("tocel");
const sbT = document.getElementById("sbT");
const result = document.getElementById("result");
let temp;


function convert(){

if(tofah.checked){
    temp = Number(numberbox.value)
    temp = temp * 9 / 5 + 32;
    result.textContent = temp + "°F"
} else if(tocel.checked){
    temp = Number(numberbox.value)
    temp = (temp - 32) * 5/9;
    result.textContent = temp + "°C"
} else {
    result.textContent = ("You did not select a unit.")
}

const value = numberbox.value;
if(value === "" || isNaN(value))
    result.textContent = "Please enter a temperature";
return;
}
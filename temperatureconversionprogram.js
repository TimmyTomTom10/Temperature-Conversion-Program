const tempInput = document.getElementById("tempInput");
const CtoF = document.getElementById("CtoF");
const FtoC = document.getElementById("FtoC");
const submit = document.getElementById("submit");
const tempOutput = document.getElementById("tempOutput");

function CtoFConvert(celcius){
    return ((9.0/5.0)*celcius) + 32;
}

function FtoCConvert(fahrenheit){
    return ((5.0/9.0)*(fahrenheit - 32));
}

submit.onclick = function(){
    console.log(tempInput.value);
    if(!CtoF.checked && !FtoC.checked){
        window.alert("Please select one which conversion rate you are doing");
    }
    else if(tempInput.value == ""){
        window.alert("Please input a valid temperature");
    }
    else{
        if(CtoF.checked){
            let celcius = Number(tempInput.value);
            tempOutput.textContent = `${CtoFConvert(celcius)}°F`;
            tempOutput.style.visibility = "visible";
        }
        else{
            let fahrenheit = Number(tempInput.value);
            tempOutput.textContent = `${FtoCConvert(fahrenheit)}°C`;
            tempOutput.style.visibility = "visible";
        }
    }

}
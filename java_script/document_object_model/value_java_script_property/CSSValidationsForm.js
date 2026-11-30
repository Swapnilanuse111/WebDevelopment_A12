// css validations form
let formDataContainer=document.getElementById("form_data_container");
function printFormData(){
    let inputFields=document.getElementsByClassName("input_fields");
    let usernameValue=inputFields[0].value;
    let passwordValue=inputFields[1].value;
    let ageValue=inputFields[2].value;
    if(inputFields[0].value.length!=0 && inputFields[1].value.length!=0 && inputFields[2].value.length!=0){
        formDataContainer.textContent=`Username : ${usernameValue} | Password : ${passwordValue} | Age : ${ageValue}`;
    }
}
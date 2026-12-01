// oninput event handler
let validationStatement=document.getElementById("validation_statement");
function validatePassword(){
    let passwordValue=document.getElementById("password_input_field").value;
    if(passwordValue.length<8){
        validationStatement.textContent="Password is weak";
        validationStatement.style.color="red";
        if(passwordValue.length==0){
            validationStatement.textContent="";
        }
    }
    else if(passwordValue.length>=8 && passwordValue.length<=15){
        validationStatement.textContent="Password is strong";
        validationStatement.style.color="green";
    }
    else if(passwordValue.length>15){
        validationStatement.textContent="Password is too long";
        validationStatement.style.color="orange";
    }
}
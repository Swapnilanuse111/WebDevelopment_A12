// onmousedown onmouseup event handlers
let eyeIconContainer=document.getElementById("eye_icon_container");
let passwordInputField=document.getElementById("password_input_field");
function showPassword(){
    passwordInputField.type="text";
    eyeIconContainer.innerHTML=`<i class="fa-solid fa-eye-slash"></i>`;
}
function hidePassword(){
    passwordInputField.type="password";
    eyeIconContainer.innerHTML=`<i class="fa-solid fa-eye"></i>`;
}
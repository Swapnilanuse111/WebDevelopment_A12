// onfocus onblur event handlers
let searchIconInputField=document.getElementById("search_icon_input_field");
function createOutline(){
    searchIconInputField.style.outline="5px solid cadetblue";
    searchIconInputField.style.outlineOffset="2px";
}
function removeOutline(){
    searchIconInputField.style.outline="none";
}
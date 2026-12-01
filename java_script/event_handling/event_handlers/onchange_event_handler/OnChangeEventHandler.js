// onchange event handler
let colorDropDownList=document.querySelector("#color_drop_down_list");
let userStatement=document.getElementById("user_statement");
function changeBodyBackgroundColor(){
    let colorValue=colorDropDownList.value;
    if(colorValue!="--SelectColor--"){
        document.body.style.backgroundColor=colorValue;
        userStatement.textContent=`User have choosen : ${colorValue}`;
    }
    else{
        document.body.style.backgroundColor="transparent";
        userStatement.textContent="";
    }
}
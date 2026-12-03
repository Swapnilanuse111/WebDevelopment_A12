// checked java script property
let paymentMethodRadioButtons=document.getElementsByClassName("payment_method_radio_buttons");
let [googlePayRadioButton,phonePeRadioButton,payTMRadioButton]=paymentMethodRadioButtons;
let confirmationStatement=document.getElementById("confirmation_statement");
let payNowButton=document.getElementById("pay_now_button");
let errorStatement=document.getElementById("error_statement");

payNowButton.addEventListener("click",()=>{
    window.setTimeout(()=>{
        confirmationStatement.style.color="green";
        if(googlePayRadioButton.checked){
            confirmationStatement.textContent=`You have choosen ${googlePayRadioButton.value}.`;
        }
        else if(phonePeRadioButton.checked){
            confirmationStatement.textContent=`You have choosen ${phonePeRadioButton.value}.`;
        }
        else if(payTMRadioButton.checked){
            confirmationStatement.textContent=`You have choosen ${payTMRadioButton.value}.`;
        }
        else{
            errorStatement.textContent="Please choose any one of the payment method for making the payment.";
            errorStatement.style.color="red";
        }
    },500);
    window.setTimeout(_=>confirmationStatement.textContent="",3000);
    errorStatement.textContent="";
    window.setTimeout(()=>{
        for(paymentMethodRadioButton of paymentMethodRadioButtons){
            paymentMethodRadioButton.checked=false;
        }
    },500);
});
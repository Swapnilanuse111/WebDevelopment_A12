/*
function expressions
    3.immediately invoked function expression
*/
(function (){
    for(printedTimes=1;printedTimes<=10;printedTimes++){
        console.log("ImmediatelyInvokedFunction");
    }
})();

/*
behavior-one
immediately invoked function without parameter and without return value
*/
(function (){
    let firstName="Het";
    let lastName="Patel";
    console.log("The FullName is "+firstName+" "+lastName)
})();

/*
behavior-two
immediately invoked function with parameter and without return value
*/
((firstName,lastName)=>{
    let fullName=firstName+" "+lastName;
    console.log("The FullName is "+fullName);
})("Atharvaa","Rahane");

/*
behavior-three
immediately invoked function with parameter and with return value
*/
let cubedNumber=((number)=>{
    return number**3;
})(10);
document.getElementById("cubed_number_value").textContent=cubedNumber;
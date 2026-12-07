/*
function-declaration
    1.named function
*/
function namedFunction(){
    for(printedTimes=1;printedTimes<=5;printedTimes++){
        console.log("NamedFunction.");
    }
}
namedFunction();

/*
behaviour-one
named function without parameters and without return values
*/
function multiplyTwoNumbers(){
    let firstNumber=10;
    let secondNumber=5;
    let multipliedValue=firstNumber*secondNumber;
    console.log("The multiplication of "+firstNumber+" and "+secondNumber+" is "+multipliedValue);
}
multiplyTwoNumbers();

/*
behaviour-two
named function with parameters and without return values
*/
function productTwoNumbers(firstNumber,secondNumber){
    let productValue=firstNumber*secondNumber;
    console.log("The product of "+firstNumber+" and "+secondNumber+" is "+productValue);
}
productTwoNumbers(20,10);

/*
behaviour-three
named function with parameters and with return values
*/
function squareRadiusValue(radius){
    let squaredRadiusValue=radius**2;
    return squaredRadiusValue;
}
function calculateAreaOfCircle(){
    let areaOfCircle=3.142*squareRadiusValue(window.prompt("Enter Radius Value"));
    return parseInt(areaOfCircle)+"cm<sup>2</sup>";
}
document.getElementById("area_of_circle_value").innerHTML=calculateAreaOfCircle();
document.getElementById("area_of_circle_logic").innerText=calculateAreaOfCircle;
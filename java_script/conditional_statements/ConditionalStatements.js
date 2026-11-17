/*
conditional statements
    1.if statement
    2.if else statement
    3.else if ladder statement
    4.switch case statement
*/
// 1.if statement
let givenNumber=-100;
if(givenNumber>0){
    console.log("GivenNumber "+givenNumber+" is positive.");
}
// 2.if else statement
if(givenNumber>0){
    console.log("GivenNumber "+givenNumber+" is positive.");
}
else{
    console.log("GivenNumber "+givenNumber+" is negative.");
}
// 3.else if ladder statement
let weatherStatus="rainy";
if(weatherStatus=="sunny"){
    console.log("Wear SunScreen and roam outside.");
}
else if(weatherStatus=="rainy"){
    console.log("Wear ZEEL rain coat and travel.");
}
else if(weatherStatus=="hazy"){
    console.log("Wear either HeadGear or SunGlasses.");
}

let numericalValue=-250;
if(numericalValue>0){
    if(numericalValue%5==0 && numericalValue%10==0){
        console.log("NumericalValue "+numericalValue+" is divisible by both 5 and 10.");
    }
    else if(numericalValue%5==0){
        console.log("NumericalValue "+numericalValue+" is divisible by 5.");
    }
    else if(numericalValue%10==0){
        console.log("NumericalValue "+numericalValue+" is divisible by 10.");
    }
    else{
        console.log("NumericalValue "+numericalValue+" is non- divisible by both 5 and 10.");
    }
}
else{
    console.log("NumericalValue "+numericalValue+" is negative, Please provide positive numerical value.");
}

var dayCount=1;
if(dayCount==1){
    console.log("Sunday.");
}
else if(dayCount==2){
    console.log("Monday");
}
else if(dayCount==3){
    console.log("Tuesday");
}
else if(dayCount==4){
    console.log("Wednesday");
}
else if(dayCount==5){
    console.log("Thursday");
}
else if(dayCount==6){
    console.log("Friday");
}
else if(dayCount==7){
    console.log("Saturday");
}

// 4.switch case statement
var dayCount=11;//key[userInput]
switch(dayCount){
    default:console.log("Please provide dayCount from 1 to 7.");
    break;
    case 1:console.log("Sunday.");
    break;
    case 2:console.log("Monday.");
    break;
    case 3:console.log("Tuesday.");
    break;
    case 4:console.log("Wednesday.");
    break;
    case 5:console.log("Thursday.");
    break;
    case 6:console.log("Friday.");
    break;
    case 7:console.log("Saturday.");
    break;
}

let monthCount=11;//key[userInput]
switch(monthCount){
    default:console.log("Please provide monthCount from 1 to 12.");
    break;
    case 1:console.log("January.");
    break;
    case 2:console.log("February.");
    break;
    case 3:console.log("March.");
    break;
    case 4:console.log("April.");
    break;
    case 5:console.log("May.");
    break;
    case 6:console.log("June.");
    break;
    case 7:console.log("July.");
    break;
    case 8:console.log("August.");
    break;
    case 9:console.log("September.");
    break;
    case 10:console.log("October.");
    break;
    case 11:console.log("November.");
    break;
    case 12:console.log("December.");
    break;
}
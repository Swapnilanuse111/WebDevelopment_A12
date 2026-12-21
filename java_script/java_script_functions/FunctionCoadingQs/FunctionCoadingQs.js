// Write a function to print "Hello World".
function Basic(){
    console.log("Hello World!");
}
Basic();


//Write a function to add two numbers.
function AdditionOfTwoNumber(){
    let numberOne=10;
    let numberTwo=5;
    let AdditionOfTwoNumber=numberOne+numberTwo;
    console.log("The Addition Of "+numberOne+" and "+numberTwo+" is: "+AdditionOfTwoNumber);
}
AdditionOfTwoNumber();

//Write a function to subtract two numbers.

function SubstractionTwoNumber(numberOne,numberTwo){
   let substraction=numberOne-numberTwo;
   console.log("Substraction Between Two Numbers"+substraction);
}
SubstractionTwoNumber(10,5);

//Write a function to multiply two numbers.

function Multipliction(a,b){
    return a*b
}
document.getElementById("Multiplication_heading").innerHTML="The Multiplication Between Two Number:-"+Multipliction(10,10);
// console.log("The Multiplication Between Two Number:-"+a);
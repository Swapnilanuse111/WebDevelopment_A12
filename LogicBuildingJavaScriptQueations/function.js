//Normal Function without Parameter Without Function
function add(){
    let numberOne=10
    let numberTwo=10
    let addtionOfTwoNumber=numberOne+numberTwo;
    console.log(addtionOfTwoNumber);
    
}
add();

//Function With Parameter

function substractionBetweenTwo(numberOne,numberTwo){
    let addtionOfTwoNumber=numberOne-numberTwo;
    console.log(addtionOfTwoNumber);
}
substractionBetweenTwo(20,10);

//function with parameter And with Function

function multiplicationBetweenTwoNumber(numberOne,numberTwo){
    return numberOne*numberTwo;
}
const Answer=multiplicationBetweenTwoNumber(5,10);
console.log(Answer);
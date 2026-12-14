// number operations
let numbers=[1,2,3,4,5];
let numberOperationValues=document.getElementsByClassName("number_operation_values");
let doubledNumberValues=numberOperationValues[0];
let tripledNumberValues=numberOperationValues[1];
let squaredNumberValues=numberOperationValues[2];
let cubedNumberValues=numberOperationValues[3];

// higher order function
function iterateNumbers(numbersArray,numberOperationalLogic){
    let numberOperationedArray=[];
    for(numbersArrayIndex=0;numbersArrayIndex<=numbersArray.length-1;numbersArrayIndex++){
        numberOperationedArray.push(numberOperationalLogic(numbersArray.at(numbersArrayIndex)));
    }
    return numberOperationedArray;
}
doubledNumberValues.textContent=`[${iterateNumbers(numbers,number=>number*2)}]`;
tripledNumberValues.textContent=`[${iterateNumbers(numbers,number=>number*3)}]`;
squaredNumberValues.textContent=`[${iterateNumbers(numbers,number=>number**2)}]`;
cubedNumberValues.textContent=`[${iterateNumbers(numbers,number=>number**3)}]`;
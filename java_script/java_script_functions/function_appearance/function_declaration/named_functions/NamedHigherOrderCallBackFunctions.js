/*
1.named higher order function
2.named call back function
*/
function namedHigherOrderFunction(anotherFunction){
    console.log(anotherFunction);
}
function namedCallBackFunction(){
    return "Named CallBack Function Executed.";
}
namedHigherOrderFunction(namedCallBackFunction);
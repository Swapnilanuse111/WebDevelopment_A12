/*
1.anonymous higher order function
2.anonymous call back function
*/
let anonymousHigherOrderFunction=function (anotherFunction){
    console.log(anotherFunction);
}
anonymousHigherOrderFunction(function (){
    return "Anonymous CallBack Function Executed.";
});
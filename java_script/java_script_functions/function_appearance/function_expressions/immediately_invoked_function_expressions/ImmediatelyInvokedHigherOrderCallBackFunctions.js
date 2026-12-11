/*
1.immediately invoked higher order function
2.immediately invoked call back function
*/
(function (anotherFunction){
    console.log(anotherFunction);
})(_=>"Immediately Invoked CallBack Function Executed.");
// named call back functions
function completeTaskOne(){
    window.setTimeout(()=>{
        console.log("TaskOne Completed.");
        completeTaskTwo();//function hoisting
    },1000);
}
function completeTaskTwo(){
    window.setTimeout(()=>{
        console.log("TaskTwo Completed.");
        completeTaskThree();//function hoisting
    },1000);
}
function completeTaskThree(){
    window.setTimeout(()=>{
        console.log("TaskThree Completed.");
    },1000);
}
completeTaskOne();
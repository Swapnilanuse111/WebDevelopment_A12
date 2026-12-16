/*
promise objects
    promise objects represents eventual completion of asynchronous operation
    1.promise state
    2.promise result
*/
// promise object chaining
function performTaskOne(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isTaskOneCompleted=true;
            if(isTaskOneCompleted){
                resolveFunction("TaskOne Completed.");
            }
            else{
                rejectFunction("TaskOne Not Completed.");
            }
        },3000);
    });
}
performTaskOne().then((taskPromiseResult)=>{
    console.log(taskPromiseResult);
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operations
        window.setTimeout(()=>{
            let isTaskTwoCompleted=true;
            if(isTaskTwoCompleted){
                resolveFunction("TaskTwo Completed.");
            }
            else{
                rejectFunction("TaskTwo Not Completed.");
            }
        },5000);
    });
})
.then((taskPromiseResult)=>{
    console.log(taskPromiseResult);
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operations
        window.setTimeout(()=>{
            let isTaskThreeCompleted=false;
            if(isTaskThreeCompleted){
                resolveFunction("TaskThree Completed.");
            }
            else{
                rejectFunction("TaskThree Not Completed.");
            }
        },7000);
    });
})
.then((taskPromiseResult)=>{
    console.log(taskPromiseResult);
})
.catch((taskPromiseResult)=>{
    console.log(taskPromiseResult);
})
.finally(()=>{
    console.log("ImportantCode Executed.");
});
/*
set clear functions
    1.window.setTimeout(timerHandlerFunction,timeOut):number[setTimeoutID]
    2.window.clearTimeout(setTimeoutID):void
    3.window.setInterval(timerHandlerFunction,timeOut):number[setTimeoutID]
    4.window.clearInterval(setIntervalID):void
*/
// 1.window.setTimeout(timerHandlerFunction,timeOut):number[setTimeoutID]
console.log("TaskOneCompleted.");
window.setTimeout(()=>{
    console.log("TaskTwoCompleted.");
},5000);
console.log("TaskThreeCompleted.");

// 3.window.setInterval(timerHandlerFunction,timeOut):number[setTimeoutID]
window.setInterval(()=>{
    console.log("SetIntervalOperations.");
},2000);
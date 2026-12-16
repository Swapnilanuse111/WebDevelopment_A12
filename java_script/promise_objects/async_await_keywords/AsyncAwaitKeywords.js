// async await keywords

async function asyncFunction(){
    return 100;
}
async function fetchUserData(){
    return {
        username:"Username",
        password:"Password"
    }
}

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
        },7000);
    });
}
function performTaskTwo(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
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
}
function performTaskThree(){
    return new Promise((resolveFunction,rejectFunction)=>{
        // asynchronous operation
        window.setTimeout(()=>{
            let isTaskThreeCompleted=true;
            if(isTaskThreeCompleted){
                resolveFunction("TaskThree Completed.");
            }
            else{
                rejectFunction("TaskThree Not Completed.");
            }
        },3000);
    });
}
function performPromiseObjectTasks(){
    console.log("PromiseObject Tasks Performance Started.");
    performTaskOne().then((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    })
    .catch((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    });
    performTaskTwo().then((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    })
    .catch((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    });
    performTaskThree().then((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    })
    .catch((promiseObjectResult)=>{
        console.log(promiseObjectResult);
    });
    console.log("PromiseObject Tasks Performance Completed.")
}
// performPromiseObjectTasks();

async function handlePromiseObjectTasks(){
    console.log("PromiseObject Tasks Handling Started.");
    let taskOneResult=await performTaskOne();
    console.log(taskOneResult);
    let taskTwoResult=await performTaskTwo();
    console.log(taskTwoResult);
    let taskThreeResult=await performTaskThree();
    console.log(taskThreeResult);
    console.log("PromiseObject Tasks Handling Completed.");
}
handlePromiseObjectTasks();
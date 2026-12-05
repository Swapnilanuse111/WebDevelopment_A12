// call back hell
window.setTimeout(()=>{
    console.log("TaskOne Completed.");
    window.setTimeout(()=>{
        console.log("TaskTwo Completed.");
        window.setTimeout(()=>{
            console.log("TaskThree Completed.");
            window.setTimeout(()=>{
                console.log("TaskFour Completed.");
                window.setTimeout(()=>{
                    console.log("TaskFive Completed.");
                },1000);
            },1000);
        },1000);
    },1000);
},1000);

let outerTaskCount=0;
let outerTaskCountSetIntervalID=window.setInterval(()=>{
    console.log(`OuterSetIntervalTask${++outerTaskCount} Completed.`);
    if(outerTaskCount==5){
        window.clearInterval(outerTaskCountSetIntervalID);
        let innerTaskCount=0;
        window.setInterval(()=>{
            console.log(`InnerSetIntervalTask${++innerTaskCount} Completed`);
        },3500);
    }
},7000);
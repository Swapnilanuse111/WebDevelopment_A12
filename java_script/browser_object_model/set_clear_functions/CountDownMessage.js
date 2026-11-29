// count down message
let countDownMessageNodeObject=document.getElementById("count_down_message");
let countDownMessage=Number(countDownMessageNodeObject.textContent);
let countDownSetIntervalID=window.setInterval(()=>{
    countDownMessageNodeObject.textContent=--countDownMessage;
    if(countDownMessage==0){
        countDownMessageNodeObject.textContent="Welcome to JavaScript Asynchronous Programming...";
        Object.assign(countDownMessageNodeObject.style,{
            fontSize:"45px",
            animation:"animateCountDownMessage 500ms linear normal both"
        });
        window.clearInterval(countDownSetIntervalID);
    }
},1000);
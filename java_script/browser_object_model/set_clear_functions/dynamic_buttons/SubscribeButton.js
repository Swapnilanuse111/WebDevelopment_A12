// subscribe button
let subscribeButton=document.getElementById("subscribe_button");
let subscribeTextContent=document.getElementById("subscribe_text_content");
let subscribeBellIcon=document.getElementById("subscribe_bell_icon");
subscribeButton.addEventListener("click",clickEventObject=>{
    if(subscribeTextContent.textContent=="Subscribe"){
        window.setTimeout(()=>{
            subscribeTextContent.textContent="Subscribed";
            Object.assign(subscribeBellIcon.style,{
                display:"block",
                animation:"animateSubscribeBellIcon 100ms linear 10 alternate none",
            });
            Object.assign(subscribeButton.style,{
                outline:"5px solid red",
                outlineOffset:"5px"
            });
        },3000);
    }
    else if(subscribeTextContent.textContent=="Subscribed"){
        window.setTimeout(()=>{
            subscribeTextContent.textContent="Subscribe";
            subscribeBellIcon.style.display="none";
            subscribeButton.style.outline="none";
        },1500);
    }
});
// date object
// Date():string
// new Date():dateObject
window.setInterval(()=>{
    const dateObject=new Date();
    // getDay():number[day]
    let day=dateObject.getDay();
    const dayArray=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    day=dayArray[day];
    // getDate():number[date]
    const date=dateObject.getDate();
    // getMonth():number[month]
    let month=dateObject.getMonth();
    const monthArray=["January","February","March","April","May","June","July","August","September","October","November","December"];
    month=monthArray[month];
    // getFullyear():number[fullYear]
    const fullYear=dateObject.getFullYear();
    // getHours():number[hours]
    const hours=dateObject.getHours();
    // getMinutes():number[minutes]
    const minutes=dateObject.getMinutes();
    // getSeconds():number[seconds]
    const seconds=dateObject.getSeconds();
    // getMilliseconds():number[milliSeconds]
    const milliSeconds=dateObject.getMilliseconds();
    console.log(dateObject.toDateString());
    console.log(dateObject.toLocaleDateString());
    console.log(dateObject.toLocaleTimeString());

    // digital clock
    const [dayNodeObject,dateNodeObject,timeNodeObject]=document.getElementsByClassName("digital_clock_tools");
    const [hoursNodeObject,minutesNodeObject,secondsNodeObject,milliSecondsNodeObject]=document.getElementsByClassName("time_tools");
    dayNodeObject.textContent=day;
    dateNodeObject.textContent=`${addZerosToTime(date)}/${month}/${fullYear}`;
    hoursNodeObject.textContent=`${addZerosToTime(hours)}:`;
    minutesNodeObject.textContent=`${addZerosToTime(minutes)}:`;
    secondsNodeObject.textContent=`${addZerosToTime(seconds)}:`;
    milliSecondsNodeObject.textContent=milliSeconds;
});
function addZerosToTime(timeValue){
    if(timeValue<=9){
        return `0${timeValue}`;
    }
    return timeValue;
}
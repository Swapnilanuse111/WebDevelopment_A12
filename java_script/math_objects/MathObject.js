// math object
let mathObject=Math;
const {PI,sqrt,cbrt,min,max,floor,ceil,pow,round,trunc,random}=mathObject;
// PI:piValue
console.log(PI);//3.142
// sqrt(number):squaredNumber
console.log(sqrt(25));//5
// cbrt(number):cubedNumber
console.log(cbrt(8));//2
// min(numbers):minimumNumber
console.log(min(10,-1,-10,11,14,15,1,5));
// max(numbers):maximumNumber
console.log(max(10,-1,-10,11,14,15,1,5));
// floor(number):floorNumber
console.log(floor(10.65));//10
// ceil(number):ceilingNumber
console.log(ceil(10.65));
// pow(number,powerValue):poweredValue
console.log(pow(5,3));//125
// round(number):roundedNumber
console.log(round(10.99));//11
// trunc(number):roundedNumber
console.log(trunc(10.99));//10
// random():randomNumber[0-1]
console.log(trunc(random()*1000000));

// otp generation
const firstDigitOTP=trunc(random()*10);
const secondDigitOTP=trunc(random()*10);
const thirdDigitOTP=trunc(random()*10);
const fourthDigitOTP=trunc(random()*10);
const fifthDigitOTP=trunc(random()*10);
const sixthDigitOTP=trunc(random()*10);
const generatedOTP=`${firstDigitOTP}${secondDigitOTP}${thirdDigitOTP}${fourthDigitOTP}${fifthDigitOTP}${sixthDigitOTP}`;

document.getElementById("generate_otp_button").addEventListener("click",()=>{
    window.setTimeout(()=>{
        if(generatedOTP.length==6){
            document.getElementById("otp").textContent=generatedOTP;
        }
    },3000);
});
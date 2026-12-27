const areaOfGray=side=>side*side;
const areaOfRightAngledTrangle=(base,hight)=>0.5*base*hight;
const areaOfCircle=(radius)=>Math.PI*radius**2;
const areaOfGrayContainer=document.getElementById("gray_area_in_pixel").textContent="Gray Area In Pixel : "+parseInt(areaOfGray(500)-areaOfRightAngledTrangle(250,250)+areaOfCircle(50))+" Pixels";
// document.getElementById("gray_area_container_logic").innerText=areaOfGrayContainer;
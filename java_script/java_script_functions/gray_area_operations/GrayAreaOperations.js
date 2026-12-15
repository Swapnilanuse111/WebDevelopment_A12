// gray area operations
let getSquareAreaPixels=side=>side*side;
let getRightAngledTriangleAreaPixels=(base,height)=>0.5*base*height;
let getCircleAreaPixels=radius=>(22/7)*radius**2;
let getGrayAreaPixels=()=>getSquareAreaPixels(500)-(getRightAngledTriangleAreaPixels(250,250)+getCircleAreaPixels(125));
document.getElementById("pixel_values").textContent=`${parseInt(getGrayAreaPixels())} pixels`;
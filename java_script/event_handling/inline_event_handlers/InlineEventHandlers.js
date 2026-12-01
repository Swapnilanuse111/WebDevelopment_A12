// inline event handlers
let navyColorButton=document.getElementById("navy_color_button");
let grayColorButton=document.getElementById("gray_color_button");
let blackColorButton=document.getElementById("black_color_button");
let bodyNodeObject=document.body;

navyColorButton.onclick=clickEventObject=>{
    console.log(`User have clicked NavyColorButton on x-axis : ${clickEventObject.x}px and on y-axis : ${clickEventObject.y}px`);
    bodyNodeObject.style.backgroundColor=navyColorButton.textContent;
}
grayColorButton.ondblclick=doubleClickEventObject=>{
    console.log(`User have clicked GrayColorButton on x-axis : ${doubleClickEventObject.x}px and on y-axis : ${doubleClickEventObject.y}px`);
    bodyNodeObject.style.backgroundColor=grayColorButton.textContent;
}
blackColorButton.onmouseover=mouseOverEventObject=>{
    console.log(`User have hovered BlackColorButton on x-axis : ${mouseOverEventObject.x}px and on y-axis : ${mouseOverEventObject.y}px`);
    bodyNodeObject.style.backgroundColor=blackColorButton.textContent;
}
/*
event listeners
nodeObject.addEventListener("type",listenerFunction):void
*/
let navyColorButton=document.getElementById("navy_color_button");
let grayColorButton=document.getElementById("gray_color_button");
let blackColorButton=document.getElementById("black_color_button");
let bodyNodeObject=document.body;

navyColorButton.addEventListener("click",clickEventObject=>bodyNodeObject.style.backgroundColor=navyColorButton.textContent);
grayColorButton.addEventListener("dblclick",doubleClickEventObject=>bodyNodeObject.style.backgroundColor=grayColorButton.textContent);
blackColorButton.addEventListener("mouseover",mouseOverEventObject=>bodyNodeObject.style.backgroundColor=blackColorButton.textContent);
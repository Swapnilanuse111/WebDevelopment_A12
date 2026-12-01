// onmouseover onmouseout event handlers
let compassContainer=document.getElementById("compass_container");
function animateCompassContainer(){
    compassContainer.style.animation="animateCompassContainer 2500ms linear infinite normal both";
}
function removeAnimationsOnCompassContainer(){
    compassContainer.style.animation="none";
}
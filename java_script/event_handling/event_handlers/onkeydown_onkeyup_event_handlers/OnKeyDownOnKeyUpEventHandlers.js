// onkeydown onkeyup event handlers
let superMarioMarquee=document.getElementById("super_mario_marquee");
function makeSuperMarioCharacterJump(){
    superMarioMarquee.style.transform="translateY(-200px)";
}
function makeSuperMarioCharacterComeBack(){
    superMarioMarquee.style.transform="translateY(0px)";
}
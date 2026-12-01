// pacman game
let pacmanCharacter=document.getElementById("pacman_character");
let xAxisCoOrdinateValue=0;
let yAxisCoOrdinateValue=0;
let bodyNodeObject=document.body;

bodyNodeObject.addEventListener("keydown",keyDownEventObject=>{
    if(keyDownEventObject.key=="ArrowRight"){
        pacmanCharacter.style.transform=`translate(${++xAxisCoOrdinateValue}vw,${yAxisCoOrdinateValue}vh)`;
        if(xAxisCoOrdinateValue==53){
            xAxisCoOrdinateValue=-53;
        }
    }
});
bodyNodeObject.addEventListener("keydown",keyDownEventObject=>{
    if(keyDownEventObject.key=="ArrowUp"){
        pacmanCharacter.style.transform=`translate(${xAxisCoOrdinateValue}vw,${--yAxisCoOrdinateValue}vh) rotate(-90deg)`;
        if(yAxisCoOrdinateValue==-57){
            yAxisCoOrdinateValue=57;
        }
    }
});
bodyNodeObject.addEventListener("keydown",keyDownEventObject=>{
    if(keyDownEventObject.key=="ArrowDown"){
        pacmanCharacter.style.transform=`translate(${xAxisCoOrdinateValue}vw,${++yAxisCoOrdinateValue}vh) rotate(90deg)`;
        if(yAxisCoOrdinateValue==57){
            yAxisCoOrdinateValue=-57;
        }
    }
});
bodyNodeObject.addEventListener("keydown",keyDownEventObject=>{
    if(keyDownEventObject.key=="ArrowLeft"){
        pacmanCharacter.style.transform=`translate(${--xAxisCoOrdinateValue}vw,${yAxisCoOrdinateValue}vh) rotateY(-180deg)`;
        if(xAxisCoOrdinateValue==-53){
            xAxisCoOrdinateValue=53;
        }
    }
});
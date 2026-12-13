// circle operations
let radius=[5,10,15,20,25];
let circleOperationalValues=document.getElementsByClassName("circle_operational_values");
let circleDiameterValues=circleOperationalValues[0];
let circleAreaValues=circleOperationalValues[1];
let circleCircumferenceValues=circleOperationalValues[2];

// higher order functions
function iterateRadius(radiusArray,circleOperationalLogic){
    let circleOperationedArray=[];
    for(radiusArrayIndex=0;radiusArrayIndex<=radiusArray.length-1;radiusArrayIndex++){
        circleOperationedArray.push(circleOperationalLogic(radiusArray.at(radiusArrayIndex)));
    }
    return circleOperationedArray;
}
circleDiameterValues.textContent=`[${iterateRadius(radius,radius=>`${radius*2}cm`)}]`;
circleAreaValues.innerHTML=`[${iterateRadius(radius,radius=>`${parseInt(3.142*radius**2)}cm<sup>2</sup>`)}]`;
circleCircumferenceValues.textContent=`[${iterateRadius(radius,radius=>`${parseInt(3.142*radius*2)}cm`)}]`;
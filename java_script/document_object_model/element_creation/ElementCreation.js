/*
element creation
    1.innerHTML java script property
    2.document.createElement("tagname"):createdNodeObject
    3.parentNodeObject.appendChild(createdNodeObject):appendedNodeObject
    4.parentNodeObject.removeChild(createdNodeObject):removedNodeObject
*/
// 1.innerHTML java script property
let purpleColorBlock=document.getElementById("purple_color_block");
purpleColorBlock.innerHTML=`<div id="lightgray_color_block" style="width:50%;height:50%;background-color:lightgray;border-radius:50%;"></div>`;

// 2.document.createElement("tagname"):createdNodeObject
let grayColorBlock=document.createElement("div");
purpleColorBlock.appendChild(grayColorBlock);
Object.assign(grayColorBlock.style,{
    width:"50%",
    height:"50%",
    backgroundColor:"gray",
    borderRadius:"50%",
    position:"absolute",
    // offset properties
    right:"0px",
    bottom:"0px"
});
let lightgrayColorBlock=document.getElementById("lightgray_color_block");
purpleColorBlock.removeChild(lightgrayColorBlock);
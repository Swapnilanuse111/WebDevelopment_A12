/*
direct selectors[document node object's properties]
    1.body:bodyNodeObject
    2.title:string
    3.images:HTMLCollection<HTMLImageElement>
    4.forms:HTMLCollection<HTMLFormElement>
    5.anchors:HTMLCollection<HTMLAnchorElement>
*/
// 1.body:bodyNodeObject
let bodyNodeObject=document.body;
Object.assign(bodyNodeObject.style,{
    backgroundImage:"url(../../../../assets/images/Space.png)",
    backgroundSize:"100%",
    fontFamily:"ProductSans",
    margin:"10px"
});
// 2.title:string
document.title="JavaScriptDirectSelectors";

// 3.images:HTMLCollection<HTMLImageElement>
let spaceImages=document.images;
for(let spaceImage of spaceImages){
    Object.assign(spaceImage.style,{
        width:"150px"
    });
}

// 4.forms:HTMLCollection<HTMLFormElement>
let formElements=document.forms;
for(let formElement of formElements){
    Object.assign(formElement.style,{
        padding:"10px",
        marginTop:"10px",
        fontSize:"20px"
    });
    if(formElement.id=="login_form"){
        Object.assign(formElement.style,{
            color:"white",
            border:"3px solid orange"
        });
    }
    if(formElement.id=="registration_form"){
        Object.assign(formElement.style,{
            color:"orange",
            border:"3px solid white"
        });
    }
}

// 5.anchors:HTMLCollection<HTMLAnchorElement>
let anchorElements=document.anchors;
for(let anchorElement of anchorElements){
    Object.assign(anchorElement.style,{
        color:"white",
        fontSize:"30px",
        fontWeight:"bold"
    });
}
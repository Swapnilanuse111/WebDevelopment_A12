// follow button
let followButton=document.getElementById("follow_button");
let followTextContent=document.getElementById("follow_text_content");
let followAngleDownIcon=document.getElementById("follow_angle_down_icon");
let unfollowContainer=document.getElementById("unfollow_container");
let unfollowContent=document.getElementById("unfollow_content");

followButton.addEventListener("click",clickEventObject=>{
    if(followTextContent.textContent=="Follow"){
        window.setTimeout(()=>{
            followTextContent.textContent="Following";
            followAngleDownIcon.style.display="inline";
        },500);
    }
    else if(followTextContent.textContent=="Following"){
        window.setTimeout(()=>{
            unfollowContainer.style.display="flex";
        },500);
    }
});
unfollowContent.addEventListener("click",clickEventObject=>{
    unfollowContainer.style.display="none";
    window.setTimeout(()=>{
        followTextContent.textContent="Follow";
        followAngleDownIcon.style.display="none";
    },500);
});
/*
in-direct selectors[document node object's functions]
    1.getElementById("id_value"):HTMLNodeObject
    2.getElementsByClassName("class_value"):HTMLCollection<NodeObjects>
    3.getElementsByTagName("tagname"):HTMLCollection<NodeObjects>
    4.getElementsByName("name_value"):NodeList<NodeObjects>
    5.querySelector("#id_value" | ".class_value" | tagname):FirstOccuredNodeObject
    6.querySelectorAll("#id_value" | ".class_value" | tagname):NodeList<NodeObjects>
*/
// 1.getElementById("id_value"):HTMLNodeObject
let coreJavaHeading=document.getElementById("core_java_heading");
coreJavaHeading.textContent="CoreJava";

// 2.getElementsByClassName("class_value"):HTMLCollection<NodeObjects>
let courseHeadings=document.getElementsByClassName("course_headings");
courseHeadings[1].textContent="WebDevelopment";
courseHeadings[2].textContent="MachineLearning";

// 3.getElementsByTagName("tagname"):HTMLCollection<NodeObjects>
let paymentButtons=document.getElementsByTagName("button");
paymentButtons[0].textContent="PayNow";
paymentButtons[1].textContent="PayLater";

// 4.getElementsByName("name_value"):NodeList<NodeObjects>
let genderRadioButtons=document.getElementsByName("gender");
console.dir(genderRadioButtons);

// 5.querySelector("#id_value" | ".class_value" | tagname):FirstOccuredNodeObject
let payNowButton=document.querySelector("#pay_now_button");
console.dir(payNowButton);

// querySelectorAll("#id_value" | ".class_value" | tagname):NodeList<NodeObjects>
let allPaymentButtons=document.querySelectorAll(".payment_buttons");
console.dir(allPaymentButtons);
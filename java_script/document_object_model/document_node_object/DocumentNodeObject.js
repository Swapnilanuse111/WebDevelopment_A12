/*
document node object
document node object properties
    1.childNodes:NodeList
    2.children:HTMLCollection
    3.childElementCount:number
    4.innerHTML java script property:string
    5.innerText java script property:string
    6.textContent java script property:string
*/
console.dir(document);
// 1.childNodes:NodeList
console.dir(document.childNodes);
console.dir(document.head.childNodes);
console.dir(document.body.childNodes);

// 2.children:HTMLCollection
console.dir(document.children);
console.dir(document.head.children);
console.dir(document.body.children);

// 3.childElementCount:number
console.log(document.childElementCount);
console.log(document.head.childElementCount);
console.log(document.body.childElementCount);

// 4.innerHTML java script property
console.log(document.getElementById("topic_heading").innerHTML);
// 5.innerText java script property
console.log(document.getElementById("topic_heading").innerText);
// 6.textContent java script property
console.log(document.getElementById("topic_heading").textContent);
document.getElementById("topic_heading").textContent="DocumentObjectModel";
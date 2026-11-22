/*
java script printing ways
1.console object
2.document object
3.window object
4.innerHTML java script property
5.innerText java script property
6.textContent java script property
*/
// 1.console object
console.log("Java","Library","JavaScript");
console.warn("Warning Message");
console.error("ErrorMessage");
console.log(console);
console.dir(console);
console.dir(document);
console.dir(window);

// 2.document object
document.write("<b>FirstTextContent</b><br/>");
document.write("SecondTextContent<br/>");
document.writeln("<span style='color: navy;font-weight:bold;'>ThirdTextContent</span><br/>");
document.writeln("FourthTextContent<br/>");
document.writeln("<b>FifthTextContent</b>");

// 3.window object
window.document.write();
window.document.writeln();
window.console.log

// 4.innerHTML java script property
document.getElementById("block_one").innerHTML="<div style='width: 75px;height: 75px;background-color: lightgray;border-radius: 15px;'></div>";

// 5.innerText java script property
document.getElementById("block_two").innerText="<div style='width: 75px;height: 75px;background-color: lightgray;border-radius: 15px;'></div>";

// 6.textContent java script property
document.getElementById("block_three").textContent="<div style='width: 75px;height: 75px;background-color: lightgray;border-radius: 15px;'></div>";
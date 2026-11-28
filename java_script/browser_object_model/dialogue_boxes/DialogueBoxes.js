/*
dialogue boxes
1.alert dialogue box
2.confirm dialogue box
3.prompt dialogue box
*/
/*
1.alert dialogue box
alert(alertMessage):void
*/
let alertStatus=window.alert("WebPage is harmful to the device.");
console.log(alertStatus,typeof alertStatus);

/*
2.confirm dialogue box
confirm(confirmMessage):boolean
*/
let confirmStatus=window.confirm("Do you want to proceed.");
console.log(confirmStatus,typeof confirmStatus);

/*
3.prompt dialogue box
prompt(promptMessage):string | null
*/
let username=window.prompt("Enter Username.");
console.log(username,typeof username);
let password=window.prompt("Enter Password");
console.log(password,typeof password);
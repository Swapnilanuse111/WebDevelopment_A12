/*
java script object functions
    1.Object.keys(object):[]<keys>
    2.Object.values(object):[]<values>
    3.Object.entries(object):[]<entries>
    4.Object.seal(object):sealedObject
    5.Object.freeze(object):frozenObject
    6.Object.isSealed(object):boolean
    7.Object.isFrozen(object):boolean
    8.Object.assign(targetObject,sourceObject):assignedObject
*/
let trainerInformations={
    firstName:"Yashwanth",
    lastName:"Rudhraa",
    teachingCourseName:"WebDevelopment",
    webTechnologiesRanks:{
        1:"HTML",
        2:"CSS",
        3:"JavaScript",
        4:"ReactJavaScript"
    },
    branchName:"QspidersHadapsar",
    salary:"15LPA",
    isMarried:false,
    isGraduated:true,
    hasEatenLunch:false,
    isFeelingSleepy:false,
    mobileNumber:9597170631,
    aadharCardNumber:289704044331,
    panCardNumber:"YAZPK1411Y",
    residentialInformations:{
        flatNumber:"WingA902",
        apartmentName:"DhanashreeAangan",
        area:"Handewadi",
        city:"Pune",
        state:"Maharashtra",
        postalCode:411028,
        country:"India",
        countryCode:"IN",
        familyMembers:{
            fatherName:"Kannan",
            motherName:"Vijaya",
            siblingName:"Samiksha",
            yashwanthFamilyMembers:{}
        },
    },
    getFullName:function (){
        return `FullName : ${this.firstName} ${this.lastName}`;
    },
    getFullResidentialAddress:function (){
        return `FlatNumber : ${this.residentialAddress.flatNumber} | ApartmentName : ${this.residentialAddress.apartmentName} | Area : ${this.residentialAddress.area} | City : ${this.residentialAddress.city} | State : ${this.residentialAddress.state}-${this.residentialAddress.postalCode} | Country : ${this.residentialAddress.country}(${this.residentialAddress.countryCode})`;
    }
}
// 1.Object.keys(object):[]<keys>
console.dir(Object.keys(trainerInformations));

// 2.Object.values(object):[]<values>
console.dir(Object.values(trainerInformations));

// 3.Object.entries(object):[]<entries>
console.dir(Object.entries(trainerInformations));

// 4.Object.seal(object):sealedObject
Object.seal(trainerInformations);
trainerInformations.age=28;//addition
trainerInformations.teachingCourseName={
    firstCourse:"WebDevelopment",
    secondCourse:"JavaLibrary"
};//updation
delete trainerInformations.isFeelingSleepy;
console.dir(trainerInformations);//deletion

// 5.Object.freeze(object):frozenObject
Object.freeze(trainerInformations);
trainerInformations.age=28;//addition
trainerInformations.branchName="JspidersJNTU";//updation
delete trainerInformations.isFeelingSleepy;
console.dir(trainerInformations);//deletion

// how to deep freeze the java script objects
function deepFreezeJavaScriptObjects(javaScriptObject){
    Object.freeze(javaScriptObject);
    Object.values(javaScriptObject).forEach(value=>{
        if(typeof value=="object" && value!=null){
            deepFreezeJavaScriptObjects(value);
        }
    });
}
deepFreezeJavaScriptObjects(trainerInformations);

// 6.Object.isSealed(object):boolean
console.log(Object.isSealed(trainerInformations));
// 7.Object.isFrozen(object):boolean
console.log(Object.isFrozen(trainerInformations));
console.log(Object.isFrozen(trainerInformations.residentialInformations));
console.log(Object.isFrozen(trainerInformations.residentialInformations.familyMembers));
console.log(Object.isFrozen(trainerInformations.residentialInformations.familyMembers.yashwanthFamilyMembers));

// 8.Object.assign(targetObject,sourceObject):assignedObject or concatenatedObject
let userOne={
    username:"user@gmail.com"
}
Object.assign(userOne,{
    password:"user_password",
    firstName:"User"
});
console.dir(userOne);


// how many ways developer can iterate on java script objects
// 1.for loop(not applicable)
// 2.for of loop:values(not applicable)
// 3.for in loop:keys:string
for(let trainerInformationsKey in trainerInformations){
    console.log(trainerInformations[trainerInformationsKey]);
}
trainerInformations.residentialInformations.familyMembers.yashwanthFamilyMembers.wifeName="Mounisha";
console.dir(trainerInformations.residentialInformations.familyMembers.yashwanthFamilyMembers);
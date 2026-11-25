// object de-structuring

// html collection object de-structuring
let quantityButtons=document.getElementsByClassName("quantity_buttons");
let [incrementButton,decrementButton,resetButton]=document.getElementsByClassName("quantity_buttons");
console.dir(incrementButton);
console.dir(decrementButton);
console.dir(resetButton);

// array object de-structuring
let studentDetails=[
    {rollNumber:101,studentName:"HetPatel"},
    {rollNumber:102,studentName:"HamzaBagwan"},
    {rollNumber:103,studentName:"Ranjith"},
    {rollNumber:104,studentName:"Kisan"}
];
let [hetPatel,hamzaBagwan,ranjith,kishan]=studentDetails;
console.dir(hetPatel);
console.dir(hamzaBagwan);
console.dir(ranjith);
console.dir(kishan);

// java script object de-structuring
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
    residentialAddress:{
        flatNumber:"WingA902",
        apartmentName:"DhanashreeAangan",
        area:"Handewadi",
        city:"Pune",
        state:"Maharashtra",
        postalCode:411028,
        country:"India",
        countryCode:"IN"
    },
    getFullName:function (){
        return `FullName : ${this.firstName} ${this.lastName}`;
    },
    getFullResidentialAddress:function (){
        return `FlatNumber : ${this.residentialAddress.flatNumber} | ApartmentName : ${this.residentialAddress.apartmentName} | Area : ${this.residentialAddress.area} | City : ${this.residentialAddress.city} | State : ${this.residentialAddress.state}-${this.residentialAddress.postalCode} | Country : ${this.residentialAddress.country}(${this.residentialAddress.countryCode})`;
    }
}
let {firstName,lastName,getFullName,getFullResidentialAddress}=trainerInformations;
console.log(firstName);
console.log(lastName);
console.log(getFullName());
console.log(getFullResidentialAddress());
// spread operator
let oddNumbers=[1,3,5,7,9];
let evenNumbers=[2,4,6,8,10];
let wholeNumbers=[...oddNumbers,0,...evenNumbers];
console.dir(wholeNumbers);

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
let updatedTrainerInformations={
    ...trainerInformations,
    hasChildren:false,
    residentialAddress:{
        ...trainerInformations.residentialAddress,
        city:"Hyderabad",
        state:"Telangana",
        postalCode:500072
    }
}
console.dir(updatedTrainerInformations);
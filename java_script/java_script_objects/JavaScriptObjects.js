/*
java script objects
    1.object literals {key:value}
    2.ObjectConstructor
    3.new ObjectConstructor
    4.ConstructorFunctions
    5.class declarations
*/
// 1.object literals {key:value}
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
console.dir(trainerInformations);
console.log(trainerInformations.getFullName());
console.log(`Residential Address : ${trainerInformations.getFullResidentialAddress()}`)
console.log(`CurrentCourse : ${trainerInformations.webTechnologiesRanks[3]}`);
// is java script object mutable or im-mutable
console.log(trainerInformations.branchName="JspidersJNTU");

/*
2.ObjectConstructor
3.new ObjectConstructor
*/
// 3.new ObjectConstructor
let hpLaptopObject=new Object();
hpLaptopObject.ownerName="Yashwanth";
hpLaptopObject.brandName="hp";
hpLaptopObject.modelName="NoteBookPC";
hpLaptopObject.color="DarkGray";
hpLaptopObject.price=35000;
hpLaptopObject.getFullDetails=function (){
    return `LaptopFullDetails : OwnerName : ${this.ownerName} | BrandName : ${this.brandName} | ModelName : ${this.modelName} | Color : ${this.color} | Price : ₹${this.price}`;
}
console.dir(hpLaptopObject);
console.log(hpLaptopObject.getFullDetails());

let hetsLaptopObject=new Object();
hetsLaptopObject.ownerName="Het Patel";
hetsLaptopObject.brandName="DELL";
hetsLaptopObject.modelName="Lattitude5490";
hetsLaptopObject.color="Black";
hetsLaptopObject.price=36950;
hetsLaptopObject.getFullDetails=function (){
    return `LaptopFullDetails : OwnerName: ${this.ownerName} | BrandName : ${this.brandName} | ModelName : ${this.modelName} | Color : ${this.color} | Price : ₹${this.price}`;
}
console.dir(hetsLaptopObject);
console.log(hetsLaptopObject.getFullDetails());

// 4.ConstructorFunctions
function LaptopObjects(ownerName,brandName,modelName,color,price){
    this.ownerName=ownerName;
    this.brandName=brandName;
    this.modelName=modelName;
    this.color=color;
    this.price=price;
    this.getFullDetails=function (){
        return `LaptopFullDetails : OwnerName: ${this.ownerName} | BrandName : ${this.brandName} | ModelName : ${this.modelName} | Color : ${this.color} | Price : ₹${this.price}`;
    }
}
let hpLaptop=new LaptopObjects("Yashwanth","hp","NoteBookPC","DarkGray",35000);
console.dir(hpLaptop);
console.log(hpLaptop.getFullDetails());
let hetsLaptop=new LaptopObjects("Het Patel","DELL","Lattitude5490","Black",36950);
console.dir(hetsLaptop);
console.log(hetsLaptop.getFullDetails());

// 5.class declarations
class Students{
    constructor(studentName,rollNumber,enrolledCourse,age){
        this.studentName=studentName;
        this.rollNumber=rollNumber;
        this.enrolledCourse=enrolledCourse;
        this.age=age;
    }
    static getFullDetails(studentName,rollNumber,enrolledCourse,age){
        return `StudentFullDetails : StudentName : ${studentName} | RollNumber : ${rollNumber} | EnrolledCourse : ${enrolledCourse} | Age : ${age}`;
    }
}
let hetStudent=new Students("Het Patel",1,"JavaFullStack",22);
console.dir(hetStudent);
console.log(Students.getFullDetails("HetPatel",1011,"FrontEndDevelopment",22));
let hamzaStudent=new Students("Hamza Bagwan",2,"PythonFullStack",21);
console.dir(hamzaStudent);
console.log(Students.getFullDetails());
// rest operator parameter
let firstRowStudents=["HetPatel","Kishan","Atharvaa","Kashinath"];
let [firstStudent,...restOfStudents]=firstRowStudents;
console.log(firstStudent);
console.log(restOfStudents);

let studentDetails={
    firstName:"Het",
    lastName:"Patel",
    age:21,
    enrolledCourse:"JavaFullStack"
}
let {firstName,lastName,...restOfStudentProperties}=studentDetails;
console.log(firstName,lastName,restOfStudentProperties);

function getCandidateName(candidateName,...restOfParameters){
    return `Candidate Name : ${candidateName} ${restOfParameters.join(" ")}`
}
console.log(getCandidateName("Atharvaa","Rahane",1011));
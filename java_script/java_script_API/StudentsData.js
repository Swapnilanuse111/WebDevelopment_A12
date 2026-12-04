// java script API fetching
let studentsDataTableBody=document.querySelector("#students_data_table_body");
async function fetchStudentsData(){
    let studentsDataResponse=await window.fetch("./StudentsData.json");
    let studentsData=await studentsDataResponse.json();
    studentsData.map((studentData,index)=>{
        studentsDataTableBody.innerHTML+=
        `
            <tr>
                <td>0${++index}</td>
                <td>${studentData.rollNumber}</td>
                <td>${studentData.studentName}</td>
                <td>${studentData.age}</td>
                <td>${studentData.enrolledCourseName}</td>
            </tr>
        `
    });
}
fetchStudentsData();
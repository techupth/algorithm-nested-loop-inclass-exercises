function showStudentsData(studentInfo) {
  let result = "";
  

  for (let i = 0; i < studentInfo.length; i++) {
    const student = studentInfo[i];
    
 
    result += "name: " + student.name + " \n";
    result += "age: " + student.age + " \n";
    result += "classNumber: " + student.classNumber + " \n";
    result += "favoriteSubject: " + student.favoriteSubject + " \n";
    result += "-------------------\n";
  }
  
  return result;
}

const studentsInfo = [
  { name: "Alice", age: 14, classNumber: 8, favoriteSubject: "Math" },
  { name: "Charlie", age: 15, classNumber: 9, favoriteSubject: "History" },
  { name: "Ethan", age: 13, classNumber: 7, favoriteSubject: "Art" },
];

console.log(showStudentsData(studentsInfo));


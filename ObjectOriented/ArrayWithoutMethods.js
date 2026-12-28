// let students = ["Rahul", "Amit", "Dev", "Amol"];
// console.log(students);

let marks = [45,80,30,90,45];

let passedStudents = [];

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
        passedStudents.push(marks[i]);
    }
    
}

console.log(passedStudents);
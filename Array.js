// What / Why / How / Example
// Array -> Array is used to store multiple values inside a single variable
// Array indexing start from zero

let students = ["Dev", "Monika", "Pooja", "Mayuri"];
console.log(students);
console.log(students[0]);
console.log(students.length);
students.push("Akash");
console.log(students.length);
console.log(students);

let index = students.indexOf("Monika");
console.log(index);
// console.log(students[5]);   // undefine
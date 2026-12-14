let studentName = "Akash";

let maths = 85;
let science = 75;
let english = 90;

let total = maths + science + english;
// console.log("Total marks: ", total);

// create a function for Average
function calculateAverage(add){
    let average = add / 3;
    return average;
}

// Call function
let average = calculateAverage(total);
// console.log(average.toFixed(2));
let grade;

if(average >= 90){
    grade = "A";
} else if( average >= 75) {
    grade = "B";
} else if(average >= 60){
    grade = "C";
} else if (average >= 35) {
    grade = "D";
} else {
    grade = "Fail";
}

console.log("Student Name: ", studentName);
console.log("Maths: ", maths);
console.log("Science: ", science);
console.log("English: ", english);
console.log("Total Marks: ", total);
console.log("Average: ", average.toFixed(2));
console.log("Grade: ", grade);
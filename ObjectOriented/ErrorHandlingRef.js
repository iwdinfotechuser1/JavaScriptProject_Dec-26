console.log("Program Started");
try {
    console.log("Inside the try block");
    let studentName = "Dev";
    console.log("Student Name", studentName);
    // Accessing an undeclared variable
    // console.log("Student Age", studentAge);
    console.log("Without Error");
} catch (error) {
    console.log("Error Occurred!");
    console.log("Error Type",error.name);
    console.log("Error Message",error.message);
}

console.log("Remaining code");
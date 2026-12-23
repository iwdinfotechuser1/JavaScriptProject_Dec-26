console.log("Program Started");

function handleError(error){
    console.log("Error Occurred!");
    console.log("Error Type",error.name);
    console.log("Error Message",error.message);
}

try {
    
    try {
        let studentName = "Rahul";
        console.log("Student Name: ", studentName);
    } catch (error) {
        throw error;
    }

    try {
        let studentAge = 25;
        let studentCity = "Pune";
        console.log("Student Age: ", studentAge);
        console.log("Student City", studentCity);  // ReferenceError
    } catch (error) {
        throw error;
    }

    try {
        let course = "SoftWare Testing";
        console.log("Course: ", course);
    } catch (error) {
        throw error;
    }
} catch (error) {
    handleError(error);
}

console.log("Program Completed");

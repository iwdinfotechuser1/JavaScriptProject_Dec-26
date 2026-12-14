function add(a,b){ // function with 2 parameters
    console.log(a+b);
}

// Function - add() -> reusable block of code
// Parameters - a,b -> Veriables defined in function
// Arguments - 10,20 -> Actual values passed
// Function Call - add(10,20) -> Executing the function
add(10,20);
add(100,20);
add(200,10);
add(300,50);

function studentDetails(name, age, course){
    console.log("Name: " +name);
    console.log("Age: " +age);
    console.log("Course: " +course);
}

studentDetails("Mayuri", 25, "Playwright");
studentDetails("Dev", 30, "Automation");

function addition(m,n){
    return m + n;  // returns sends the result back
}

let result = addition(50,100);
console.log(result);
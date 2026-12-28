function greet() {
    console.log("Hello Callback");
}

function display(abc){
    console.log("Welcome to JavaScript");
    abc();
}

display(greet);
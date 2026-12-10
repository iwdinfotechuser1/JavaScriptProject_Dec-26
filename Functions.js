function login(){ // Normal Function
    console.log("Enter Username");
    console.log("Enter password");
    console.log("Click Submit Button");
}

login();

function loginWeb(username, password){  // Function with Parameters 
    console.log("Username: " +username);
    console.log("Password: " +password);
}

loginWeb("admin", "admin123");
loginWeb("user", "user123");
async function welcome(){
    return "Welcome to Javascript";
}

// aysnc function always returns the promise

welcome().then((result) => {
    console.log(result);
});
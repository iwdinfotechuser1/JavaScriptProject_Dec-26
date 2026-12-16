let promise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Opeartion Failed");
    }
});

console.log(promise);



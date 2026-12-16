let myPromise = new Promise((resolve, reject) => {
   resolve("Data received successfully");
});

myPromise.then((result) => {
    console.log(result);
});


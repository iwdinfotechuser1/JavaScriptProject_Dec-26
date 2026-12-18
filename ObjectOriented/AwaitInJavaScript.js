function getData(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data Recived Successfully");
        },3000);
    })
}

// async function always return promise

async function displayData(){
    console.log("Before API Call");    // Step - 1

    let result = await getData();     // Step - 2
    console.log(result);
    console.log("After API Call");   // Step - 3
}

displayData();
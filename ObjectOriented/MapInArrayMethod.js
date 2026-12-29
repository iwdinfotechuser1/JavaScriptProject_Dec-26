let numbers = [1, 2, 3, 4];

let result = numbers.map(function(num){
    return num * 2;
});

console.log(result);

// [2, 4, 6, 8]

let students = ["rahul", "amit", "priya", "pooja", "amol"];

let final = students.map(function(name){
    return name.toUpperCase();
});

console.log(final);
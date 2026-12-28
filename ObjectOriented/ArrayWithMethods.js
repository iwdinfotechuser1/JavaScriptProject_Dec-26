let marks = [45,80,30,90,45];

let passedStudents = marks.filter(function(mark){
    return mark >= 40;
});



console.log(passedStudents);
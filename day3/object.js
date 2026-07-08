//creation of object
let student1 = {
    name: "Srilakshmi",
    branch: "CDS",
};
let student2 = new Object({
id: 2,
name: "Lakshmi",
branch: "CSE",

});
console.log(student1);
console.log(student2);





//reading individual item
console.log(student1.branch);



//Adding  an item to existing object
student.marks = 90;
console.log(student);

//updating an item to existing object
student.name = "Lakshmi";
console.log(student);

//deleting the item
delete student.branch;
console.log(student);
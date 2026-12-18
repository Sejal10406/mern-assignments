const students = [
 {
 id: 1,
 name: "Rahul Patil",
 email: "rahul@gmail.com",
 course: "MERN Stack",
 marks: 85,
 city: "Pune",
 isActive: true,
 },
 {
 id: 2,
 name: "Priya Sharma",
 email: "priya@gmail.com",
 course: "Java",
 marks: 92,
 city: "Mumbai",
 isActive: true,
 },
 {
 id: 3,
 name: "Amit Deshmukh",
 email: "amit@gmail.com",
 course: "Python",
 marks: 68,
 city: "Pune",
 isActive: false,
 },
 {
 id: 4,
 name: "Sneha Joshi",
 email: "sneha@gmail.com",
 course: "MERN Stack",
 marks: 75,
 city: "Nashik",
 isActive: true,
 },
 {
 id: 5,
 name: "Rohan Shinde",
 email: "rohan@gmail.com",
 course: "Java",
 marks: 55,
 city: "Mumbai",
 isActive: true,
 },
 {
 id: 6,
 name: "Neha Pawar",
 email: "neha@gmail.com",
 course: "Python",
 marks: 88,
 city: "Pune",
 isActive: true,
 },
];


//  1. display all sample records
console.log("-------display all sample records-------------")
students.forEach((arr)=>{console.log(arr.id);
    console.log(arr.name);
    console.log(arr.email);
    console.log(arr.course);
    console.log(arr.course);
    console.log(arr.city);
    console.log(arr.isActive);
});

// 2. Display only the name, email and course of each student using the map() method.
console.log("-------Name, Email, Course-------------")
students.map((e)=>e).forEach((e)=>{
    console.log(e.name);
    console.log(e.email);
    console.log(e.course);
});

// 3. Display all students enrolled in the MERN Stack course using the filter() method.
console.log("----------------Enrolled in MERN-------------------------")
students.filter((e)=>e.course=="MERN Stack").forEach((e)=>{
    console.log(e.id)
    console.log(e.name)
});

// 4. Display all students who have scored more than 75 marks using the filter() method.
console.log("----------------More Than 75 Marks-------------------------")
students.filter((e)=>e.marks>75).forEach((e)=>{
    console.log(e.id)
    console.log(e.name)
});

// 5. Find the student whose ID is 3 using the find() method.
console.log("-----------ID 3------------------")
const data = students.find((e)=>e.id==3);
console.log(data.name)
console.log(data)

// 6. Sort students by their marks in descending order using the sort() method.
console.log("-------Sort in descending---------")
students.sort((a,b)=>b.marks-a.marks);
students.forEach((e)=>console.log(e))
students.forEach((e)=>console.log(e.marks))

// 7. Display the names of all students in uppercase using the map() method
console.log("----------Uppercase students------------")
// students.map((e)=>e.name).forEach((e)=>console.log(e.toUpperCase()))
students.map((e)=>e.name.toUpperCase()).forEach((e)=>console.log(e))
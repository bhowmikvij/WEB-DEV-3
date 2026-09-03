const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Updated student data array with names, sections, and courses
const students = [
    { rollNo: 1, name: "krishna", section: "A", course: "Computer Science" },
    { rollNo: 2, name: "Rahul", section: "B", course: "Information Technology" },
    { rollNo: 3, name: "Anjali", section: "A", course: "Computer Science" },
    { rollNo: 4, name: "Amit", section: "C", course: "Data Science" },
    { rollNo: 5, name: "Priya", section: "B", course: "Information Technology" }
];

////////Read Operation
app.get("/students", (req, res) => {
    res.json(students);
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:${PORT}");
});
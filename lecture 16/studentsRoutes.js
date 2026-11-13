// mongoose
const express = require("express");
const mongoose = require("mongoose");
const Employee = require("./models/employee.model.js");
const app = express();
const PORT = 3000;





mongoose.connect("mongodb://localhost:27017/GoogleDB").then(() => {
  console.log("Database Connected");
}).catch((err) => {
  console.error(err);
})
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



request: {
  "name": "John Doe",
  "age": 30,
  "position": "Software Engineer"
}

// 109

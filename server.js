const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Password@123', // add your mysql password
    database: 'schooldb'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

// Add Student
app.post('/add', (req, res) => {
    const { name, tamil, english, maths, science, social } = req.body;

    const total = tamil + english + maths + science + social;
    let grade = "";

    if (total >= 450) grade = "A";
    else if (total >= 400) grade = "B";
    else if (total >= 350) grade = "C";
    else grade = "D";

    const sql = `INSERT INTO students 
    (name, tamil, english, maths, science, social, total, grade) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [name, tamil, english, maths, science, social, total, grade], 
    (err, result) => {
        if (err) throw err;
        res.send("Student Added Successfully");
    });
});

// View Students
app.get('/view', (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

// Delete Student
app.delete('/delete/:id', (req, res) => {
    db.query("DELETE FROM students WHERE id=?", [req.params.id], 
    (err, result) => {
        if (err) throw err;
        res.send("Student Deleted");
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

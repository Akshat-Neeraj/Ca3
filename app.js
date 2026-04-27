const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/studentDB');

// Match this to your HTML inputs: name, email, course
const student = mongoose.model('student', {
    name: String,
    email: String,
    course: String
});

app.get('/', async (req, res) => {
    const allStudents = await student.find();
    res.render('index', { students: allStudents });
});

// Changed route to '/' to match your HTML form action
app.post('/', async (req, res) => {
    const newStudent = new student({
        name: req.body.name,
        email: req.body.email,
        course: req.body.course
    });
    await newStudent.save();
    res.redirect('/');
});

// Changed to .post because HTML forms cannot send .delete requests
app.post('/delete/:id', async (req, res) => {
    await student.findByIdAndDelete(req.params.id);
    res.redirect('/'); // Refresh the page after deleting
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
const express = require('express');
const { getAllStudents, getStudentById, addStudent, editStudent, deleteStudent } = require('../controllers/studentController');
const { checkAuth } = require('../middleware/checkAuth');

const router = express.Router();

// auth student routes
router.use(checkAuth);

// Student routes
router.get('/all-student', getAllStudents);
router.get('/get-student-by-id/:id', getStudentById);
router.post('/add-student', addStudent);
router.put('/edit-student/:id', editStudent);
router.delete('/delete-student/:id', deleteStudent);

module.exports = router;
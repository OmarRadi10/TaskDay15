const { studentsData } = require('../models/students');

// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await studentsData.find();
        res.status(200).json(students);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get student by ID
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;
        const student = await studentsData.findById(id);
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        res.status(200).json(student);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add new student
const addStudent = async (req, res) => {
    try {
        const { firstName, lastName, email, age, grade } = req.body;
        
        // required fields
        if (!firstName || !lastName || !email || !age || !grade) {
            return res.status(400).json({ message: 'all fields required' });
        }
        
        // Check student email exists
        const existingStudent = await studentsData.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: 'Student email exists' });
        }
        
        const newStudent = await studentsData.create({
            firstName,
            lastName,
            email,
            age,
            grade
        });
        
        res.json(newStudent);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update student
const editStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, age, grade } = req.body;
        
        // Find student
        const student = await studentsData.findById(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        //  check email exists
        if (email && email !== student.email) {
            const existingStudent = await studentsData.findOne({ email });
            if (existingStudent) {
                return res.status(400).json({ message: 'already exists' });
            }
        }
        
        // Update student 
        const updatedStudent = await studentsData.findByIdAndUpdate(
            id,
            { firstName, lastName, email, age, grade },
            { new: true }
        );
        
        res.json(updatedStudent);
    } catch (error) {
        console.error(error);
        res.json({ message: 'Server error' });
    }
};

// Delete student
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        
        const student = await studentsData.findById(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        await studentsData.findByIdAndDelete(id);
        
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    addStudent,
    editStudent,
    deleteStudent
};

const express = require('express');
const { getAllUsers, getUserById, addUser, editUser, deleteUser } = require('../controllers/userController');
const { checkAuth } = require('../middleware/checkAuth');

const router = express.Router();

// auth routes
router.use(checkAuth);

// User routes
router.get('/all-users', getAllUsers);
router.get('/get-user-by-id/:id', getUserById);
router.post('/add-user', addUser);
router.put('/edit-user/:id', editUser);
router.delete('/delete-user/:id', deleteUser);

module.exports = router;
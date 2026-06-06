const express = require('express');
const router = express.Router();

// Test Route
router.get('/test', (req, res) => {
    res.send('Employee Route Working');
});

// Get All Employees
router.get('/', (req, res) => {

    res.json([
        {
            id: 1,
            name: 'Rahul',
            email: 'rahul@gmail.com',
            department: 'Production',
            attendance: 'Present',
            status: 'Completed'
        },
        {
            id: 2,
            name: 'Priya',
            email: 'priya@gmail.com',
            department: 'Sales',
            attendance: 'Present',
            status: 'In Progress'
        }
    ]);

});

// Add Employee
router.post('/', (req, res) => {

    res.json({
        message: 'Employee Added Successfully'
    });

});

// Delete Employee
router.delete('/:id', (req, res) => {

    res.json({
        message: 'Employee Deleted Successfully'
    });

});

module.exports = router;

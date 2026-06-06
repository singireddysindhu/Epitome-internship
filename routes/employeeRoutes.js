const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Test Route
router.get('/test', (req, res) => {
    res.send('Employee Route Working');
});

// Get All Employees
router.get('/', (req, res) => {

    db.query('SELECT * FROM employees', (err, results) => {

        if (err) {
            res.status(500).json(err);
        } else {
            res.json(results);
        }

    });

});

// Add Employee
router.post('/', (req, res) => {

    const {
        name,
        email,
        department,
        attendance,
        task_status
    } = req.body;

    const sql = `
        INSERT INTO employees
        (name,email,department,attendance,task_status)
        VALUES (?,?,?,?,?)
    `;

    db.query(
        sql,
        [name, email, department, attendance, task_status],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
            } else {
                res.json({
                    message: 'Employee Added Successfully'
                });
            }

        }
    );

});

// Delete Employee
router.delete('/:id', (req, res) => {

    const id = req.params.id;

    db.query(
        'DELETE FROM employees WHERE id=?',
        [id],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
            } else {
                res.json({
                    message: 'Employee Deleted Successfully'
                });
            }

        }
    );

});

module.exports = router;
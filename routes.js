const express = require('express');
const router = express.Router();
const db = require('./db');

/* Login */
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email=? AND password=?';
    db.query(sql, [email, password], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.length > 0) {
            res.send(result[0]);
        } else {
            res.status(401).send('Invalid credentials');
        }
    });
});

/* View Courses */
router.get('/courses', (req, res) => {
    db.query('SELECT * FROM courses', (err, result) => {
        if (err) return res.status(500).send(err);
        res.send(result);
    });
});

/* Register Course */
router.post('/register', (req, res) => {
    const { user_id, course_id } = req.body;
    const sql = 'INSERT INTO registrations (user_id, course_id) VALUES (?, ?)';
    db.query(sql, [user_id, course_id], err => {
        if (err) return res.status(500).send(err);
        res.send('Course registered successfully');
    });
});

/* Admin: Add Course */
router.post('/add-course', (req, res) => {
    const { course_code, course_name, capacity } = req.body;
    const sql = 'INSERT INTO courses VALUES (NULL, ?, ?, ?, ?)';
    db.query(sql, [course_code, course_name, capacity, capacity], err => {
        if (err) return res.status(500).send(err);
        res.send('Course added');
    });
});
module.exports = router;
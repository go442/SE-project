const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crs_db'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed');
    } else {
        console.log('Connected to MySQL database');
    }
});

module.exports = db;

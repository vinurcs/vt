const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;

// Ініціалізація бази даних
const db = new sqlite3.Database('./visitors.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the visitors database.');
    // Створюємо таблицю, якщо її не існує
    db.run(`CREATE TABLE IF NOT EXISTS visitors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ip TEXT,
        userAgent TEXT,
        language TEXT,
        timezone TEXT,
        screenResolution TEXT,
        gpu TEXT,
        timestamp TEXT
    )`);
});

// Middleware для обробки JSON-даних та роздачі статичних файлів
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint для логування відвідувачів
app.post('/log', (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const { userAgent, language, timezone, screenResolution, gpu } = req.body;
    const timestamp = new Date().toISOString();

    const sql = `INSERT INTO visitors (ip, userAgent, language, timezone, screenResolution, gpu, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [ip, userAgent, language, timezone, screenResolution, gpu, timestamp], (err) => {
        if (err) {
            return console.error(err.message);
        }
        res.status(201).send({ message: 'Visitor logged' });
    });
});

// Endpoint для отримання даних про відвідувачів
app.get('/data', (req, res) => {
    const sql = `SELECT * FROM visitors ORDER BY timestamp DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            throw err;
        }
        res.status(200).json(rows);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
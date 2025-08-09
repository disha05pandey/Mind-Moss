const db = require('../database/database');

class Quiz {
    static create(userId, title, description) {
        return new Promise((resolve, reject) => {
            db.run(
                'INSERT INTO quizzes (user_id, title, description) VALUES (?, ?, ?)',
                [userId, title, description],
                function(err) {
                    if (err) reject(err);
                    resolve(this.lastID);
                }
            );
        });
    }

    static getById(quizId) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM quizzes WHERE id = ?', [quizId], (err, row) => {
                if (err) reject(err);
                resolve(row);
            });
        });
    }
}

module.exports = Quiz;
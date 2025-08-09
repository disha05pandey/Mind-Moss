const db = require('../database/database');

class StudySession {
    static create(userId, duration, sessionType) {
        return new Promise((resolve, reject) => {
            db.run(
                'INSERT INTO study_sessions (user_id, duration, session_type) VALUES (?, ?, ?)',
                [userId, duration, sessionType],
                function(err) {
                    if (err) reject(err);
                    resolve(this.lastID);
                }
            );
        });
    }
}

module.exports = StudySession;
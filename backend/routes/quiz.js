const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const authMiddleware = require('../middleware/auth');

router.post('/create', authMiddleware, async (req, res) => {
    try {
        const { title, description } = req.body;
        const quizId = await Quiz.create(req.userId, title, description);
        res.json({ id: quizId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/test', (req, res) => {
    res.json({ message: 'Quiz route working' });
});

module.exports = router;
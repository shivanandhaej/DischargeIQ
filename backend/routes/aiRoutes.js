const express = require('express');
const router = express.Router();

// Layer 2 – AI Coordination Layer

router.post('/nlp/simplify', (req, res) => {
    // Simulates NLP Engine: Simplifies discharge notes into patient-friendly instructions
    const { notes } = req.body;
    if (!notes) return res.status(400).json({ error: 'Clinical notes required' });

    const simpleInstructions = `Take your amoxicillin twice per day after meals. Drink plenty of water. Call Dr. Smith if your fever returns over 101F.`;
    res.json({ original: notes, patientFriendly: simpleInstructions });
});

router.get('/predict/discharge-time', (req, res) => {
    // Simulates Prediction Model: Estimates discharge completion time based on live bottlenecks
    const waitMinutes = Math.floor(Math.random() * 60) + 15; // Random 15-75 mins
    res.json({
        estimatedTimeMinutes: waitMinutes,
        bottleneck: waitMinutes > 45 ? 'Insurance Pre-check' : 'None'
    });
});

router.get('/prioritize/beds', (req, res) => {
    // Simulates Prioritization Engine: Flags urgent bed-release cases
    const prioritizedPatients = [
        { id: '104', name: 'Sarah Connor', room: '402', priorityScore: 95, reason: 'ER overflow incoming' },
        { id: '101', name: 'John Doe', room: '204', priorityScore: 82, reason: 'High demand ward' }
    ];
    res.json(prioritizedPatients);
});

router.get('/alerts', (req, res) => {
    // Sends smart alerts to departments when delays occur
    const alerts = [
        { type: 'Critical', department: 'Insurance', message: 'John Doe missing auth code C-492. High rejection probability.' },
        { type: 'Warning', department: 'Pharmacy', message: '3 patients waiting > 20 mins. Re-prioritize Queue B.' }
    ];
    res.json(alerts);
});

module.exports = router;

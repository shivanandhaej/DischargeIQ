const express = require('express');
const router = express.Router();

// Layer 3 - User Interface Layer (APIs for Frontend consumption)

// Patient Tracking Data
router.get('/patient/tracking/:id', (req, res) => {
    const patientId = req.params.id;

    res.json({
        id: patientId,
        name: 'Sarah Connor',
        room: '402',
        ward: 'B',
        doctor: 'Dr. Smith',
        estimatedMinutesRemaining: 45,
        steps: [
            { id: 1, title: 'Clinical Approval', status: 'completed', time: '10:30 AM', desc: 'Doctor has approved discharge.' },
            { id: 2, title: 'Pharmacy Clearance', status: 'completed', time: '10:45 AM', desc: 'Medications prepared and verified.' },
            { id: 3, title: 'Insurance Approval', status: 'current', time: 'In Progress', desc: 'Pre-check complete. Awaiting final authorization.' },
            { id: 4, title: 'Final Billing', status: 'pending', time: 'Pending', desc: 'Reconciling final charges.' },
            { id: 5, title: 'Ready for Home', status: 'pending', time: '', desc: 'You are ready to leave!' }
        ]
    });
});

// Staff Kanban Board Data
router.get('/staff/kanban', (req, res) => {
    const kanbanData = {
        pending: [
            { id: '101', name: 'John Doe', room: '204', wait: '45m', priority: 'high', type: 'Insurance Delay' },
            { id: '102', name: 'Alice Smith', room: '312', wait: '1h 10m', priority: 'medium', type: 'Doctor Revision' }
        ],
        billing: [
            { id: '103', name: 'Mike Ross', room: '401', wait: '15m', priority: 'low', type: 'Final Rec' }
        ],
        pharmacy: [
            { id: '104', name: 'Sarah Connor', room: '402', wait: '30m', priority: 'high', type: 'Meds Prep' },
            { id: '105', name: 'Bruce Wayne', room: '105', wait: '5m', priority: 'low', type: 'Verification' }
        ],
        ready: [
            { id: '106', name: 'Clark Kent', room: '501', wait: 'Ready', priority: 'success', type: 'Transport' }
        ]
    };

    res.json(kanbanData);
});

module.exports = router;

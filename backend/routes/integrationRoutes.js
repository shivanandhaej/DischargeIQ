const express = require('express');
const router = express.Router();

// Mock Data
const mockPharmacyStatus = { status: 'Cleared', pendingMeds: 0, lastUpdated: new Date() };
const mockLabStatus = { status: 'Pending', pendingReports: ['Blood Work'], lastUpdated: new Date() };
const mockBillingData = {
    totalCharges: 2480.50,
    itemized: [
        { service: 'Room & Board', amount: 1200 },
        { service: 'Pharmacy & Meds', amount: 850.50 },
        { service: 'Lab Tests', amount: 430 }
    ]
};
const mockInsuranceStatus = {
    provider: 'BlueCross',
    preCheckStatus: 'Approved',
    coverageExpected: 2000,
    patientResponsibility: 480.50
};

// Layer 1 - Integration Layer (Simulated APIs to HIS)
router.get('/pharmacy/clearance', (req, res) => {
    res.json(mockPharmacyStatus);
});

router.get('/lab/reports', (req, res) => {
    res.json(mockLabStatus);
});

router.get('/billing/charges', (req, res) => {
    // Virtual Billing Agent auto-sync
    res.json({ message: 'Charges auto-synced successfully', data: mockBillingData });
});

router.get('/insurance/status', (req, res) => {
    res.json(mockInsuranceStatus);
});

module.exports = router;

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const integrationRoutes = require('./routes/integrationRoutes');
const aiRoutes = require('./routes/aiRoutes');
const uiRoutes = require('./routes/uiRoutes');

app.use('/api/integration', integrationRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/ui', uiRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', service: 'DischargeIQ Backend Engine' });
});

app.listen(PORT, () => {
    console.log(`DischargeIQ Orchestrator running on port ${PORT}`);
});

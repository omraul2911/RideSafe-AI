const express = require('express');
const cors = require('cors');
const rideController = require('./controllers/rideController');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.post('/api/start-ride', rideController.startRide);
app.post('/api/end-ride', rideController.endRide);
app.get('/api/ride-data', rideController.getRideData);

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

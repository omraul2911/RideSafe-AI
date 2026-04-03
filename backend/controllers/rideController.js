const simulation = require('../services/simulation');

exports.startRide = (req, res) => {
    simulation.start();
    res.json({ success: true, message: 'Ride started', state: simulation.getState() });
};

exports.endRide = (req, res) => {
    simulation.stop();
    const finalState = simulation.getState();
    res.json({ success: true, message: 'Ride ended', summary: finalState });
};

exports.getRideData = (req, res) => {
    res.json(simulation.getState());
};

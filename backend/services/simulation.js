let state = {
    isRiding: false,
    score: 100,
    startTime: null,
    duration: 0,
    telemetry: { speed: 0, acceleration: 0, brakingForce: 0, leanAngle: 0, timestamp: Date.now() },
    events: [],
    history: []
};

let intervalId = null;
let overspeedSeconds = 0;

function start() {
    state = {
        isRiding: true,
        score: 100,
        startTime: Date.now(),
        duration: 0,
        telemetry: { speed: 0, acceleration: 0, brakingForce: 0, leanAngle: 0, timestamp: Date.now() },
        events: [],
        history: []
    };
    overspeedSeconds = 0;
    
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(tick, 1000);
}

function stop() {
    state.isRiding = false;
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
}

function triggerEvent(message, penalty) {
    state.events.unshift({
        message,
        penalty,
        timestamp: Date.now()
    });
    // keep only latest 50 events in memory
    if (state.events.length > 50) state.events.pop();
    
    state.score -= Math.abs(penalty);
    if (state.score < 0) state.score = 0;
}

function tick() {
    const acc = (Math.random() * 10) - 5; // -5 to +5
    let newSpeed = state.telemetry.speed + (acc * 3.6); 
    
    if (newSpeed < 0) newSpeed = 0;
    if (newSpeed > 120) newSpeed = 120;
    
    let braking = 0;
    if (acc < 0 && newSpeed > 0) {
        braking = Math.abs(acc) + Math.random() * 1.5;
        if (braking > 6) braking = 6;
    }
    
    let lean = 0;
    if (newSpeed > 10) {
        lean = Math.random() * 20;
        if (Math.random() > 0.8) {
            lean += Math.random() * 25; 
        }
    }
    if (lean > 45) lean = 45;
    
    state.telemetry = {
        speed: Math.round(newSpeed),
        acceleration: Number(acc.toFixed(1)),
        brakingForce: Number(braking.toFixed(1)),
        leanAngle: Math.round(lean),
        timestamp: Date.now()
    };
    
    state.history.push({...state.telemetry});
    if (state.history.length > 300) state.history.shift(); // keep last 5 mins to prevent memory leak
    state.duration++;
    
    const { speed, acceleration, brakingForce, leanAngle } = state.telemetry;
    
    if (brakingForce > 4) {
        triggerEvent('Harsh braking detected', -10);
    }
    if (acceleration > 3) {
        triggerEvent('Rapid acceleration', -10);
    }
    if (leanAngle > 35) {
        triggerEvent('Unsafe turning', -5);
    }
    if (speed > 80) {
        overspeedSeconds++;
        if (overspeedSeconds === 6) { 
            triggerEvent('Overspeeding', -15);
            overspeedSeconds = 0; 
        }
    } else {
        overspeedSeconds = 0;
    }
}

function getState() {
    return state;
}

module.exports = { start, stop, getState };

// Predefined Credentials
const AUTH_CREDENTIALS = {
    username: "admin",
    password: "password123"
};

// Application State
// Application State
let cityData = {
    selectedCity: 'All Kerala',
    districts: [
        'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
        'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram',
        'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
    ],
    metrics: {},
    congestionLevel: 'Low',
    energyPeriod: 'Off-Peak',
    sensors: 4250,
    activeTimeframes: { traffic: 'daily', waste: 'daily', energy: 'daily' }
};

// Initialize Metrics for all districts
function initializeData() {
    const districts = [...cityData.districts, 'All Kerala'];
    districts.forEach(d => {
        const isState = d === 'All Kerala';
        cityData.metrics[d] = {
            traffic: isState ? 450 : Math.floor(Math.random() * 400) + 200,
            waste: isState ? 12.5 : parseFloat((Math.random() * 5 + 1).toFixed(1)),
            wastePercent: isState ? 45 : Math.floor(Math.random() * 60) + 20,
            energy: isState ? 840 : Math.floor(Math.random() * 300) + 100,
            history: {
                traffic: {
                    daily: Array(6).fill(0).map(() => Math.floor(Math.random() * 100) + 300),
                    weekly: Array(7).fill(0).map(() => Math.floor(Math.random() * 1000) + 2000),
                    monthly: Array(4).fill(0).map(() => Math.floor(Math.random() * 3000) + 9000)
                },
                waste: {
                    daily: Array(6).fill(0).map(() => Math.floor(Math.random() * 30) + 25),
                    weekly: Array(7).fill(0).map(() => Math.floor(Math.random() * 25) + 50),
                    monthly: Array(4).fill(0).map(() => Math.floor(Math.random() * 60) + 300)
                },
                energy: {
                    daily: Array(6).fill(0).map(() => Math.floor(Math.random() * 50) + 150),
                    weekly: Array(7).fill(0).map(() => Math.floor(Math.random() * 300) + 1100),
                    monthly: Array(4).fill(0).map(() => Math.floor(Math.random() * 800) + 5000)
                }
            }
        };
    });
}
initializeData();

// Charts
let trafficChart, wasteChart, energyChart;

// DOM Elements
const loginOverlay = document.getElementById('login-overlay');
const dashboardContainer = document.getElementById('dashboard-container');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const currentTimeEl = document.getElementById('current-time');

// 1. Authentication Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === AUTH_CREDENTIALS.username && pass === AUTH_CREDENTIALS.password) {
        showDashboard();
    } else {
        loginError.classList.remove('hide');
        setTimeout(() => loginError.classList.add('hide'), 3000);
    }
});

function showDashboard() {
    loginOverlay.classList.remove('active');
    loginOverlay.classList.add('hide');
    dashboardContainer.classList.remove('hide');
    initApp();
}

logoutBtn.addEventListener('click', () => {
    location.reload(); // Simple way to reset state and show login
});

// window.addEventListener('load', initApp); // Removed to prevent duplicate initialization

// 2. Initialization
function initApp() {
    updateTime();
    setInterval(updateTime, 1000);
    initCharts();
    startDataSimulation();
    initNavigation();
    updateBriefing();
    updateInsights('overview');
}

function updateTime() {
    const now = new Date();
    currentTimeEl.textContent = now.toLocaleString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
}

// 3. Chart.js Setup
function initCharts() {
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');
    const ctxWaste = document.getElementById('wasteChart').getContext('2d');
    const ctxEnergy = document.getElementById('energyChart').getContext('2d');

    // Labels Generators
    const getLabels = (timeframe) => {
        if (timeframe === 'daily') {
            const labels = [];
            for (let i = 5; i >= 0; i--) {
                const d = new Date();
                d.setHours(d.getHours() - i);
                const hour = d.getHours() % 12 || 12;
                const ampm = d.getHours() >= 12 ? 'pm' : 'am';
                labels.push(`${hour}${ampm}`);
            }
            return labels;
        } else if (timeframe === 'weekly') {
            return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        } else {
            return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        }
    };

    trafficChart = new Chart(ctxTraffic, {
        type: 'line',
        data: {
            labels: getLabels('daily'),
            datasets: [{
                label: 'Vehicles/min',
                data: cityData.metrics[cityData.selectedCity].history.traffic.daily,
                borderColor: '#00d2ff',
                backgroundColor: 'rgba(0, 210, 255, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false }, ticks: { color: '#a0a0a0' } },
                x: { grid: { display: false }, border: { display: false }, ticks: { color: '#a0a0a0' } }
            }
        }
    });

    wasteChart = new Chart(ctxWaste, {
        type: 'bar',
        data: {
            labels: getLabels('daily'),
            datasets: [{
                label: 'Tons',
                data: cityData.metrics[cityData.selectedCity].history.waste.daily,
                backgroundColor: '#00ff88',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a0a0a0' } },
                x: { grid: { display: false }, ticks: { color: '#a0a0a0' } }
            }
        }
    });

    energyChart = new Chart(ctxEnergy, {
        type: 'line',
        data: {
            labels: getLabels('daily'),
            datasets: [{
                label: 'MW/h',
                data: cityData.metrics[cityData.selectedCity].history.energy.daily,
                borderColor: '#ff9d00',
                backgroundColor: 'rgba(255, 157, 0, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false }, ticks: { color: '#a0a0a0' } },
                x: { grid: { display: false }, border: { display: false }, ticks: { color: '#a0a0a0' } }
            }
        }
    });
}

window.switchTimeframe = (category, timeframe) => {
    cityData.activeTimeframes[category] = timeframe;

    // Update Chart Titles if needed (already set in HTML IDs)
    const titleEl = document.getElementById(`${category}-chart-title`);
    const timeText = timeframe.charAt(0).toUpperCase() + timeframe.slice(1);

    let baseTitle = "";
    if (category === 'traffic') baseTitle = "Traffic Flow Trends";
    if (category === 'waste') baseTitle = "Waste Generation Trends";
    if (category === 'energy') baseTitle = "Energy Consumption Trends";

    titleEl.textContent = `${baseTitle} (${timeText})`;

    // Update Buttons
    const container = document.querySelector(`.timeframe-toggle[data-chart="${category}"]`);
    const labelMap = { daily: 'day', weekly: 'weekly', monthly: 'monthly' };
    container.querySelectorAll('.tf-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim().toLowerCase() === labelMap[timeframe]) btn.classList.add('active');
    });

    // Update Chart Data
    let chart;
    if (category === 'traffic') chart = trafficChart;
    if (category === 'waste') chart = wasteChart;
    if (category === 'energy') chart = energyChart;

    if (chart) {
        chart.data.labels = getChartLabels(timeframe);
        chart.data.datasets[0].data = cityData.metrics[cityData.selectedCity].history[category][timeframe];
        chart.update();
    }
};

window.switchCity = (cityName) => {
    cityData.selectedCity = cityName;
    addAlert(`Viewing data for: ${cityName}`, 'info');

    // Update city selector value (if not already set via selector)
    document.getElementById('city-selector').value = cityName;

    // Update Map Highlights
    document.querySelectorAll('.map-zone').forEach(zone => {
        zone.classList.remove('active');
        if (zone.getAttribute('data-name') === cityName) {
            zone.classList.add('active');
        }
    });

    // Update Report Summary
    updateDistrictReport(cityName);

    // Update all UI components immediately
    updateUI();

    // Update charts with new city's history
    ['traffic', 'waste', 'energy'].forEach(cat => {
        const chart = (cat === 'traffic' ? trafficChart : (cat === 'waste' ? wasteChart : energyChart));
        if (chart) {
            const timeframe = cityData.activeTimeframes[cat];
            chart.data.labels = getChartLabels(timeframe);
            chart.data.datasets[0].data = cityData.metrics[cityData.selectedCity].history[cat][timeframe];
            chart.update('active');
        }
    });

    const activeNav = document.querySelector('.nav-item.active');
    updateInsights(activeNav ? activeNav.getAttribute('data-section') : 'overview');
};

function updateDistrictReport(cityName) {
    const summaryEl = document.getElementById('district-summary');
    if (cityName === 'All Kerala') {
        summaryEl.innerHTML = "Select a specific district on the map to see localized analytics.";
        return;
    }

    const m = cityData.metrics[cityName];
    const trafficTrend = m.traffic > 500 ? "Increasing" : "Stable";
    const wasteStatus = m.wastePercent > 80 ? "CRITICAL" : (m.wastePercent > 60 ? "Warning" : "Normal");

    summaryEl.innerHTML = `
        <div class="report-stat-grid">
            <div class="report-item">
                <span class="report-label">Traffic Status</span>
                <span class="report-value">${trafficTrend} (${m.traffic} v/m)</span>
            </div>
            <div class="report-item">
                <span class="report-label">Waste Level</span>
                <span class="report-value">${m.wastePercent}% (${wasteStatus})</span>
            </div>
            <div class="report-item">
                <span class="report-label">Energy Load</span>
                <span class="report-value">${m.energy} MW/h</span>
            </div>
        </div>
        <p style="margin-top:12px; font-size:0.85rem; opacity:0.8;">
            * Analytics based on real-time big data processing from ${cityData.sensors.toLocaleString()} active sensors across ${cityName}.
        </p>
    `;
}

// Map Tooltip Logic
const mapTooltip = document.getElementById('map-tooltip');
if (mapTooltip) {
    document.querySelectorAll('.map-zone').forEach(zone => {
        zone.addEventListener('mousemove', (e) => {
            const name = zone.getAttribute('data-name');
            mapTooltip.textContent = name;
            mapTooltip.classList.remove('hide');
            mapTooltip.style.left = (e.pageX + 15) + 'px';
            mapTooltip.style.top = (e.pageY + 15) + 'px';
        });
        zone.addEventListener('mouseleave', () => {
            mapTooltip.classList.add('hide');
        });
    });
}

function getChartLabels(timeframe) {
    if (timeframe === 'daily') {
        const labels = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setHours(d.getHours() - i);
            const hour = d.getHours() % 12 || 12;
            const ampm = d.getHours() >= 12 ? 'pm' : 'am';
            labels.push(`${hour}${ampm}`);
        }
        return labels;
    } else if (timeframe === 'weekly') {
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    } else {
        return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    }
}

// 4. Data Simulation Engine
function startDataSimulation() {
    setInterval(() => {
        const districts = cityData.districts;

        districts.forEach(d => {
            const metrics = cityData.metrics[d];
            // Traffic fluctuations (rule-based)
            const hour = new Date().getHours();
            const isPeakTraffic = (hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 20);
            const baseTrafficChange = isPeakTraffic ? (Math.random() * 30 + 10) : (Math.random() * 20 - 10);
            metrics.traffic = Math.max(100, Math.min(1000, Math.round(metrics.traffic + baseTrafficChange)));

            // Waste % fluctuations (rule-based)
            metrics.wastePercent += (Math.random() * 2) - 0.5;
            metrics.wastePercent = Math.max(10, Math.min(100, parseFloat(metrics.wastePercent.toFixed(1))));

            // Energy fluctuations
            metrics.energy += Math.floor(Math.random() * 11) - 5;
            metrics.energy = Math.max(50, metrics.energy);
        });

        // Update All Kerala (Aggregate)
        const all = cityData.metrics['All Kerala'];
        all.traffic = Math.round(districts.reduce((sum, d) => sum + cityData.metrics[d].traffic, 0) / districts.length);
        all.energy = Math.round(districts.reduce((sum, d) => sum + cityData.metrics[d].energy, 0));
        all.wastePercent = Math.round(districts.reduce((sum, d) => sum + cityData.metrics[d].wastePercent, 0) / districts.length);

        // Global sensor fluctuation
        cityData.sensors += Math.floor(Math.random() * 3) - 1;
        cityData.sensors = Math.max(4000, cityData.sensors);

        updateUI();
        updateCharts();
        checkThresholds();
    }, 3000);
}

function updateUI() {
    const metrics = cityData.metrics[cityData.selectedCity];

    // Traffic
    const trafficEl = document.getElementById('traffic-value');
    if (trafficEl) trafficEl.textContent = metrics.traffic;

    // Waste (Percentage)
    const wasteEl = document.getElementById('waste-value');
    if (wasteEl) {
        wasteEl.textContent = metrics.wastePercent;
        // Optionally update a progress bar if we had one
    }

    // Energy
    const energyEl = document.getElementById('energy-value');
    if (energyEl) energyEl.textContent = metrics.energy;

    // IoT Sensors
    const iotEl = document.getElementById('iot-value');
    if (iotEl) iotEl.textContent = cityData.sensors.toLocaleString();

    // Pulse effects for changed values
    document.querySelectorAll('.stat-value').forEach(el => {
        el.parentElement.classList.add('pulse');
        setTimeout(() => el.parentElement.classList.remove('pulse'), 500);
    });

    // Update new indicators
    updateStatusIndicators();


    // Update Active Insights if not in overview
    const activeNav = document.querySelector('.nav-item.active');
    if (activeNav) {
        const section = activeNav.getAttribute('data-section');
        updateInsights(section);
        if (section === 'overview') updateBriefing();
    }
}

// 9. Simplified Briefing & Urban Score
function updateBriefing() {
    const scoreValEl = document.getElementById('urban-score-value');
    const scoreStatusEl = document.getElementById('urban-score-status');
    const briefingTextEl = document.getElementById('briefing-text');
    const scoreCircle = document.querySelector('.score-circle');

    // Calculate Urban Score (Simplified)
    const metrics = cityData.metrics[cityData.selectedCity];
    const trafficScore = Math.max(0, 100 - (metrics.traffic / 10));
    const energyScore = Math.max(0, 100 - (metrics.energy / 15));
    const totalScore = Math.round((trafficScore + energyScore) / 2);

    scoreValEl.textContent = totalScore;

    // Update Score UI
    if (totalScore >= 85) {
        scoreStatusEl.textContent = "Excellent";
        scoreStatusEl.style.color = "var(--accent-success)";
        scoreCircle.style.background = "var(--accent-success)";
    } else if (totalScore >= 65) {
        scoreStatusEl.textContent = "Stable";
        scoreStatusEl.style.color = "var(--accent-warning)";
        scoreCircle.style.background = "var(--accent-warning)";
    } else {
        scoreStatusEl.textContent = "Critical";
        scoreStatusEl.style.color = "var(--accent-error)";
        scoreCircle.style.background = "var(--accent-error)";
    }

    // Generate Briefing Text
    let briefing = "";
    if (metrics.traffic < 400) briefing += "Traffic is flowing smoothly. ";
    else if (metrics.traffic < 700) briefing += "Traffic is heavy but manageable. ";
    else briefing += "Traffic congestion is high - suggest alternate routes. ";

    if (metrics.wastePercent > 80) briefing += "Waste levels are critical—pickup required! ";
    else briefing += "Waste management is within safe limits. ";

    briefing += "Energy resources are stable.";

    briefingTextEl.textContent = briefing;
}

function updateInsights(section) {
    const container = document.getElementById('dept-insights');
    const predEl = document.getElementById('prediction-content');
    const sugEl = document.getElementById('suggestion-content');

    if (section === 'overview') {
        container.classList.add('hide');
        return;
    }

    const engine = INSIGHT_ENGINE[section];
    if (engine) {
        container.classList.remove('hide');
        predEl.textContent = engine.getPrediction();
        sugEl.textContent = engine.getSuggestion();
    } else {
        container.classList.add('hide');
    }
}

function updateStatusIndicators() {
    const congestionEl = document.getElementById('congestion-indicator');
    const energyPeriodEl = document.getElementById('energy-period');
    const m = cityData.metrics[cityData.selectedCity];

    if (congestionEl) {
        const level = m.traffic > 750 ? 'High' : (m.traffic > 500 ? 'Moderate' : 'Low');
        congestionEl.textContent = `Congestion: ${level}`;
        congestionEl.className = `stat-badge badge-${level === 'High' ? 'error' : (level === 'Moderate' ? 'warning' : 'neutral')}`;
    }

    if (energyPeriodEl) {
        const hour = new Date().getHours();
        const isPeak = (hour >= 18 && hour <= 22);
        energyPeriodEl.textContent = isPeak ? "Peak" : "Off-Peak";
        energyPeriodEl.className = `stat-badge badge-${isPeak ? 'warning' : 'neutral'}`;
    }
}

function updateCharts() {
    const metrics = cityData.metrics[cityData.selectedCity];

    // Update Daily History with current live values
    if (trafficChart && cityData.activeTimeframes.traffic === 'daily') {
        metrics.history.traffic.daily[metrics.history.traffic.daily.length - 1] = metrics.traffic;
        trafficChart.data.datasets[0].data = metrics.history.traffic.daily;
        trafficChart.update('none');
    }

    if (energyChart && cityData.activeTimeframes.energy === 'daily') {
        metrics.history.energy.daily[metrics.history.energy.daily.length - 1] = metrics.energy;
        energyChart.data.datasets[0].data = metrics.history.energy.daily;
        energyChart.update('none');
    }

    // Update Waste Chart
    if (wasteChart && cityData.activeTimeframes.waste === 'daily') {
        metrics.history.waste.daily[metrics.history.waste.daily.length - 1] = metrics.wastePercent;
        wasteChart.data.datasets[0].data = metrics.history.waste.daily;
        wasteChart.update('none');
    }
}

// 5. Alert & Status System
// checkThresholds has been consolidated at the bottom of the file

function addAlert(message, type = 'info') {
    const alertsContainer = document.getElementById('alerts-container');
    const existing = Array.from(alertsContainer.children).some(child => child.textContent.includes(message));

    if (!existing) {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const alert = document.createElement('div');
        alert.className = `alert-item ${type}`;
        alert.innerHTML = `<span class="alert-time">${time}</span> <span class="alert-msg">${message}</span>`;
        alertsContainer.prepend(alert);

        if (alertsContainer.children.length > 5) {
            alertsContainer.lastElementChild.remove();
        }
    }
}

// 6. Manual Simulation Controls
window.simulateTraffic = (val) => {
    const metrics = cityData.metrics[cityData.selectedCity];
    metrics.traffic = Math.max(0, metrics.traffic + val);
    metrics.history.traffic.daily.shift();
    metrics.history.traffic.daily.push(metrics.traffic);

    updateUI();
    updateCharts();
    checkThresholds();
    addAlert(`Manual Override: ${cityData.selectedCity} traffic adjusted by ${val > 0 ? '+' : ''}${val} v/m`, "info");
};

window.simulateWaste = (val) => {
    const metrics = cityData.metrics[cityData.selectedCity];
    metrics.waste = Math.max(0, parseFloat((metrics.waste + val).toFixed(1)));

    updateUI();
    updateCharts();
    checkThresholds();
    addAlert(`Manual Override: ${cityData.selectedCity} waste adjusted by ${val > 0 ? '+' : ''}${val}T`, "info");
};

window.simulateEnergy = (val) => {
    const metrics = cityData.metrics[cityData.selectedCity];
    metrics.energy = Math.max(0, metrics.energy + val);
    updateUI();
    updateCharts();
    checkThresholds();
    addAlert(`Manual Override: ${cityData.selectedCity} energy grid load adjusted by ${val > 0 ? '+' : ''}${val}MW`, "info");
};

window.scheduleCollection = () => {
    addAlert(`Waste collection scheduled for ${cityData.selectedCity}.`, "info");
    const metrics = cityData.metrics[cityData.selectedCity];
    if (metrics.waste >= 4.0) {
        metrics.waste = 0.5; // Simulate clearing
    }
    updateUI();
    updateCharts();
    checkThresholds();
};


window.resetSimulations = () => {
    initializeData();
    updateUI();
    updateCharts();
    checkThresholds();
    document.getElementById('alerts-container').innerHTML = '<div class="alert-item info">System simulation reset to default parameters.</div>';
};

// 8. Prediction & Suggestion Engine (Enhanced AI Simulation)
const INSIGHT_ENGINE = {
    traffic: {
        getPrediction: () => {
            const m = cityData.metrics[cityData.selectedCity];
            const hour = new Date().getHours();
            if (hour >= 16 && hour <= 19) {
                return `AI PREDICTION: Tomorrow evening peak traffic in ${cityData.selectedCity} will be HIGH due to observed cumulative trends. Suggesting 15% increase in public transport frequency.`;
            }
            return `AI ANALYSIS: Traffic in ${cityData.selectedCity} is currently ${m.traffic > 600 ? 'HEAVY' : 'STABLE'}. Projected flow indicates a 5% reduction in congestion over the next hour.`;
        },
        getSuggestion: () => {
            const m = cityData.metrics[cityData.selectedCity];
            if (m.traffic > 700) return `STRATEGIC: Traffic congestion reduction protocols activated for ${cityData.selectedCity}. Rerouting heavy vehicles to peripheral bypass roads.`;
            return "EFFICIENCY: Flow optimization algorithm active. Signal synchronization maintained for fuel economy.";
        }
    },
    waste: {
        getPrediction: () => {
            const m = cityData.metrics[cityData.selectedCity];
            if (m.wastePercent > 75) {
                return `AI ALERT: Waste generation is increasing rapidly in ${cityData.selectedCity}. Predictive model identifies 85% probability of bin overflow within 4 hours.`;
            }
            return `AI INSIGHT: ${cityData.selectedCity} waste collection cycle is 92% efficient. Total daily generation trending -3% compared to seasonal average.`;
        },
        getSuggestion: () => {
            const m = cityData.metrics[cityData.selectedCity];
            if (m.wastePercent > 80) return `ACTION: Waste Overflow – Pickup Required in ${cityData.selectedCity}. Dispatching autonomous collection fleet to zone ${Math.floor(Math.random() * 10) + 1}.`;
            return "SUSTAINABILITY: Smart bin sensors reporting 100% connectivity. No emergency collection needed.";
        }
    },
    energy: {
        getPrediction: () => {
            const m = cityData.metrics[cityData.selectedCity];
            return `GRID PREDICTION: Energy consumption in ${cityData.selectedCity} is expected to decrease during next non-peak hours. Solar grid storage at 84% capacity.`;
        },
        getSuggestion: () => {
            const m = cityData.metrics[cityData.selectedCity];
            if (cityData.energyPeriod === "Peak") return "PEAK LOAD MGMT: High demand detected. Suggesting residential dynamic pricing adjustment to shift 50MW load.";
            return "STABILITY: Renewables providing 42% of current load. Grid frequency stable at 50.02Hz.";
        }
    },
    iot: {
        getPrediction: () => {
            return "NETWORK PREDICTION: 5G Mesh reliability in Kerala clusters expected to remain at 99.98%. Identifying edge node maintenance for next window.";
        },
        getSuggestion: () => {
            return "CYBERSECURITY: Routine threat-detection scan complete. Zero vulnerabilities identified in Kochi InfoPark sensory grid.";
        }
    }
};

// Continuous Monitoring for Alert System
function checkThresholds() {
    const m = cityData.metrics[cityData.selectedCity];

    // Traffic Alert
    const trafficCard = document.getElementById('traffic-stat');
    if (m.traffic > 750) {
        addAlert(`🚨 High Traffic Alert in ${cityData.selectedCity}: ${m.traffic} v/m reached.`, "error");
        if (trafficCard) trafficCard.className = "glass-card stat-card bg-error";
    } else if (m.traffic > 550) {
        if (trafficCard) trafficCard.className = "glass-card stat-card bg-warning";
    } else {
        if (trafficCard) trafficCard.className = "glass-card stat-card";
    }

    // Waste Alert
    const wasteCard = document.getElementById('waste-stat');
    if (m.wastePercent >= 80) {
        addAlert(`🚨 Waste Overflow – Pickup Required in ${cityData.selectedCity} (${m.wastePercent}%).`, "error");
        if (wasteCard) wasteCard.className = "glass-card stat-card bg-error";
    } else if (m.wastePercent > 60) {
        if (wasteCard) wasteCard.className = "glass-card stat-card bg-warning";
    } else {
        if (wasteCard) wasteCard.className = "glass-card stat-card";
    }

    // Energy Alert
    const energyCard = document.getElementById('energy-stat');
    if (m.energy > 950) {
        addAlert(`⚠️ Grid Overload in ${cityData.selectedCity}.`, "error");
        if (energyCard) energyCard.className = "glass-card stat-card bg-error";
    } else {
        if (energyCard) energyCard.className = "glass-card stat-card";
    }

    // Update City Status (Visual)
    const statusBox = document.getElementById('city-status-box');
    const statusText = document.getElementById('city-status-text');
    const statusDesc = document.getElementById('city-status-desc');

    let score = 100;
    let scoreDesc = "";

    if (m.traffic > 600) {
        score -= 30;
        scoreDesc += "High traffic congestion detected. ";
    } else {
        scoreDesc += "Traffic flow is optimal. ";
    }

    if (m.wastePercent > 70) {
        score -= 20;
        scoreDesc += "Waste collection required. ";
    } else {
        scoreDesc += "Waste management is under control. ";
    }

    if (m.energy > 900) {
        score -= 20;
        scoreDesc += "Energy grid is near peak capacity.";
    } else {
        scoreDesc += "Energy grid is stable.";
    }

    if (score >= 80) {
        statusBox.className = "status-box status-good";
        statusText.textContent = "GOOD";
        if (statusDesc) statusDesc.textContent = `Overall urban operational efficiency for ${cityData.selectedCity} is currently optimal. ${scoreDesc}`;
    } else if (score >= 50) {
        statusBox.className = "status-box status-moderate";
        statusText.textContent = "STABLE";
        if (statusDesc) statusDesc.textContent = `Urban operations for ${cityData.selectedCity} are stable but require attention. ${scoreDesc}`;
    } else {
        statusBox.className = "status-box status-critical";
        statusText.textContent = "CRITICAL";
        if (statusDesc) statusDesc.textContent = `Critical attention needed for ${cityData.selectedCity}. ${scoreDesc}`;
    }
}
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const contentItems = document.querySelectorAll('[data-category]');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = item.getAttribute('data-section');

            // Update Active Nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update Prediction & Suggestions
            updateInsights(targetSection);

            // Filter Content with smooth transitions
            contentItems.forEach(content => {
                const category = content.getAttribute('data-category');

                if (targetSection === 'overview' || category === targetSection) {
                    // Show item
                    content.classList.remove('content-hidden');
                    // Small timeout to allow display:block to take effect before opacity transition
                    requestAnimationFrame(() => {
                        content.classList.remove('content-fade-out');
                    });
                } else {
                    // Hide item
                    content.classList.add('content-fade-out');
                    // Wait for transition before display:none
                    setTimeout(() => {
                        if (content.classList.contains('content-fade-out')) {
                            content.classList.add('content-hidden');
                        }
                    }, 400);
                }
            });

            // Adjust charts for potential layout shifts
            setTimeout(() => {
                if (trafficChart) trafficChart.resize();
                if (wasteChart) wasteChart.resize();
                if (energyChart) energyChart.resize();
            }, 450);
        });
    });
}

// 10. PDF Report Generation
window.generatePDFReport = () => {
    addAlert(`Generating PDF Report for ${cityData.selectedCity}...`, "info");

    // Create a temporary container for the report
    const reportDiv = document.createElement('div');
    reportDiv.className = 'pdf-report-container';
    reportDiv.style.display = 'block'; // Make sure it's visible to html2pdf temporarily

    const m = cityData.metrics[cityData.selectedCity];
    const dateStr = new Date().toLocaleString();

    // Status Logic
    const trafficLevel = m.traffic > 750 ? 'High' : (m.traffic > 500 ? 'Medium' : 'Low');
    const wasteZoneCondition = m.wastePercent >= 80 ? 'Critical' : 'Normal';
    const wastePickupStatus = m.wastePercent >= 80 ? 'Required' : 'Scheduled';
    const energyPeakTime = '18:00 - 22:00'; // Standard peak hours
    const currentHour = new Date().getHours();
    const trafficPeakTime = (currentHour >= 8 && currentHour <= 10) || (currentHour >= 17 && currentHour <= 20) ? 'Currently Peak' : 'Morning/Evening Peak';

    // Get charts images
    let trafficImg = '', wasteImg = '', energyImg = '';
    if (trafficChart) trafficImg = trafficChart.toBase64Image();
    if (wasteChart) wasteImg = wasteChart.toBase64Image();
    if (energyChart) energyImg = energyChart.toBase64Image();

    // Alerts logic
    let alertsHTML = '';
    if (m.traffic > 600) alertsHTML += `<div class="pdf-alert-item pdf-alert-warning">⚠️ High Traffic Alert</div>`;
    if (m.wastePercent >= 80) alertsHTML += `<div class="pdf-alert-item pdf-alert-error">🚨 Waste Overflow Alert (>80%)</div>`;
    if (m.energy > 800) alertsHTML += `<div class="pdf-alert-item pdf-alert-warning">⚠️ High Energy Grid Load</div>`;
    if (!alertsHTML) alertsHTML = `<div class="pdf-alert-item pdf-alert-good">✅ All Systems Normal</div>`;

    reportDiv.innerHTML = `
        <div class="pdf-header">
            <h2>Data-Driven Enhancement of Urban Resources through Big Data in Smart Cities</h2>
            <h3>City Focus: ${cityData.selectedCity}</h3>
            <p>Generated on: ${dateStr} | Source: Kerala Nexus Urban Grid</p>
        </div>
        
        <div class="pdf-intro">
            <h3>City Overview: ${cityData.selectedCity}</h3>
            <p>This report presents a comprehensive real-time analysis of urban parameters leveraging IoT sensors and predictive big data modeling.</p>
            <div class="pdf-overview-grid">
                <div class="pdf-overview-item"><strong>Traffic Level:</strong> ${trafficLevel}</div>
                <div class="pdf-overview-item"><strong>Waste Level:</strong> ${m.wastePercent}%</div>
                <div class="pdf-overview-item"><strong>Energy Load:</strong> ${m.energy} MW/h</div>
            </div>
        </div>

        <div class="pdf-section">
            <h3>📊 Departmental Analysis</h3>
            <div class="pdf-3col-grid">
                <div>
                    <h4>🚗 Traffic</h4>
                    <table class="pdf-compact-table">
                        <tr><td>Congestion</td><td>${trafficLevel}</td></tr>
                        <tr><td>Peaks</td><td>${trafficPeakTime}</td></tr>
                        <tr><td>Action</td><td>${trafficLevel === 'High' ? 'Reroute & Optimize signals' : 'Maintain sync'}</td></tr>
                    </table>
                </div>
                <div>
                    <h4>♻️ Waste Management</h4>
                    <table class="pdf-compact-table">
                        <tr><td>Capacity</td><td>${m.wastePercent}%</td></tr>
                        <tr><td>Condition</td><td>${wasteZoneCondition}</td></tr>
                        <tr><td>Pickup</td><td>${wastePickupStatus}</td></tr>
                    </table>
                </div>
                <div>
                    <h4>⚡ Energy Grid</h4>
                    <table class="pdf-compact-table">
                        <tr><td>Usage</td><td>${m.energy} MW/h</td></tr>
                        <tr><td>Peak Time</td><td>${energyPeakTime}</td></tr>
                        <tr><td>Action</td><td>Shift heavy loads</td></tr>
                    </table>
                </div>
            </div>
        </div>
        
        <div class="pdf-section">
            <h3>📈 Charts & Visual Data (Daily Trends)</h3>
            <div class="pdf-charts">
                <div class="pdf-chart-item">
                    <h4>Traffic Trend</h4>
                    <img src="${trafficImg}" alt="Traffic Chart" />
                </div>
                <div class="pdf-chart-item">
                    <h4>Waste Level</h4>
                    <img src="${wasteImg}" alt="Waste Chart" />
                </div>
                <div class="pdf-chart-item">
                    <h4>Energy Usage</h4>
                    <img src="${energyImg}" alt="Energy Chart" />
                </div>
            </div>
        </div>
        
        <div class="pdf-section">
            <div class="pdf-2col-grid">
                <div class="pdf-insights-block">
                    <h3>💡 Reports & Insights</h3>
                    <ul>
                        <li>Traffic patterns indicate a 15% reduction compared to last week's average.</li>
                        <li>Energy consumption optimized dynamically during non-peak hours.</li>
                        <li>Waste collection efficiency improved by autonomous routing.</li>
                        <li><strong>AI Prediction:</strong> Traffic will be ${trafficLevel === 'Low' ? 'MODERATE' : 'HIGH'} tomorrow.</li>
                        <li><strong>AI Prediction:</strong> Expected surge in energy demand during evening peak.</li>
                        <li><strong>AI Prediction:</strong> Waste increasing in next 2 days.</li>
                    </ul>
                </div>
                <div class="pdf-alerts-block">
                    <h3>⚠️ Alerts Summary</h3>
                    ${alertsHTML}
                    
                    <h3 style="margin-top: 20px;">🧑‍💼 Admin Notes</h3>
                    <div class="pdf-admin-notes">
                        <p>No manual overrides present. Automated algorithms handling current operational loads efficiently.</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="pdf-footer">
            <p><strong>Generated by: Smart City System</strong></p>
            <p><em>Disclaimer: This is a simulated report for academic purposes.</em></p>
        </div>
    `;

    // Pass the raw HTML string to html2pdf to prevent DOM boundary clipping
    const htmlObj = reportDiv.outerHTML;

    // Options for html2pdf
    const opt = {
        margin: 15,
        filename: `SmartCity_Report_${cityData.selectedCity.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Generate PDF directly from outerHTML
    html2pdf().set(opt).from(htmlObj).save().then(() => {
        addAlert("PDF Report Downloaded Successfully.", "success");
    }).catch(err => {
        console.error("PDF Gen Error:", err);
        addAlert("Failed to generate PDF report.", "error");
    });
};

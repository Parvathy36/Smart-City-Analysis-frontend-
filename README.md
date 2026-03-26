# Smart Kerala Dashboard | Urban Intelligence Hub

## Overview
The **Smart Kerala Dashboard (KeralaNexus)** is an advanced, real-time urban management interface designed to monitor, simulate, and manage city-wide operations across districts in Kerala. The platform provides comprehensive insights into traffic flow, waste management, energy consumption, and IoT sensor networks through an elegant glassmorphism-based UI.

## Features
- **Administrator Authentication:** Secure login overlay for system administrators (Default Credentials: `admin` / `password123`).
- **City-Specific Monitoring:** View aggregate data for the entire state of Kerala or filter metrics by individual districts (e.g., Thiruvananthapuram, Ernakulam, Kozhikode).
- **Live Interactive Charts:** Dynamic time-series visualization (Daily, Weekly, Monthly) for Traffic, Waste, and Energy sectors, powered by Chart.js.
- **Dynamic Digital Twin:** View the city's overall operational efficiency status (categorized as *Good*, *Stable*, or *Critical*) driven by real-time simulated sensory data inputs.
- **System Simulation Controls:** Manually override or simulate real-world conditions (e.g., increasing traffic volume, adding waste, overloading energy grids, or scheduling municipal cleanups).
- **AI-Powered Insights:** Get real-time predictive outlooks and strategic suggestions based on current live city metrics.
- **PDF Report Generation:** One-click download of professional, summarized status reports for stakeholders using `html2pdf.js`.
- **Live Incident Feed:** A real-time notification system displaying threshold alerts (e.g., Waste Overflow, Grid Overload, High Traffic).

## Tech Stack
- **Structure:** HTML5 with semantic layout elements.
- **Styling:** Vanilla CSS3 featuring a custom dark theme, Glassmorphism UI components, responsive layout, CSS variables, and clean animations. Custom typography uses Google Fonts (*Inter* & *Outfit*).
- **Core Logic:** Vanilla JavaScript (ES6) handling state management, data simulation, UI updates, and DOM manipulation.
- **External Libraries:** 
  - [Chart.js](https://www.chartjs.org/) for rendering data visualization canvases.
  - [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/) for generating downloadable PDF reports directly from the browser.

## Setup & Usage
1. Clone or download the project files into a local directory.
2. Open `index.html` in any modern web browser. No local development server is strictly necessary, though recommended for optimal performance.
3. Log in using the predefined credentials:
   - **Username:** `admin`
   - **Password:** `password123`
4. Use the sidebar to navigate through various urban management sectors, and use the city selector dropdown in the top header to change the viewed district.

## Interface Elements
- **Overview:** General briefing, Urban Score calculation, and downloadable reports.
- **Traffic Control:** Monitor vehicle flow (vehicles/minute) and congestion indicators.
- **Waste Management:** Track waste generation percentages and critical fill levels.
- **Energy Grid:** Supervise energy loads (MW/h) and Peak/Off-Peak status.
- **IoT Hub:** Check active connected sensor count and cybersecurity scan results.

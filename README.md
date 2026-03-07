# 🌦️ Async Weather Tracker

**Lab Assignment 2 | Web Dev II (Advanced JS & React)** A high-performance, **Vanilla JavaScript** weather monitoring system designed to demonstrate the mechanics of the **JavaScript Event Loop, Asynchronous Request Handling, and Persistent Client-Side Storage.**

---

# 🚀 Features

- **Real-time Weather Intelligence:** Fetches live data (Temp, Humidity, Wind) using the OpenWeatherMap API.
- **Event Loop Visualizer:** An integrated "Runtime Monitor" that logs the execution order of:
  - **Synchronous Tasks** (Call Stack execution)
  - **Microtasks** (Promises/V8 Engine priority)
  - **Macrotasks** (Browser Task Queue via `setTimeout`)
- **Memory Bank:** Utilizes `localStorage` (via `lab2_cache`) to persist search history across sessions.
- **Error Mitigation:** Robust `try...catch` implementation for network failures and "Target unreachable" scenarios.
- **Neon-Glass UI:** A unique, responsive interface built with modern CSS (Flexbox, Grid, and Glassmorphism).

# 🛠️ Technology Stack

| Component    | Technology                              |
| ------------ | --------------------------------------- |
| Logic        | Vanilla JavaScript (ES6+)               |
| API Handling | Fetch API with `async/await`            |
| Styling      | CSS3 (Custom Properties & Blur Filters) |
| Storage      | Web Storage API (Local Storage)         |
| Structure    | HTML5 Semantic Tags                     |

# 🧠 Technical Deep Dive: The Event Loop

This project serves as a practical demonstration of how JavaScript handles concurrency. When the `executeWeatherCheck` function is triggered, the execution follows this priority:

1. **Call Stack (Sync):** Immediate execution of "INITIATING SYNC BLOCK" logs.
2. **Microtask Queue:** Once the stack is clear, the `Promise.resolve().then()` executes.
3. **Task Queue (Macrotask):** The `setTimeout` callback is processed only after the microtask queue is exhausted.
4. **Async/Await:** The `fetch` operation is offloaded to the Web API container, allowing the main thread to remain unblocked while waiting for the data packet.

# 📂 Project Structure

```text
├── index.html    # Structure & Element IDs (e.g., userInputCity, res-temp)
├── style.css     # Glassmorphism & Neon UI Layout
├── script.js     # Async Logic & Event Loop Monitoring
└── README.md     # Project Documentation
```

# 🔧 Setup & Installation

1. **Copy the source files** into a local directory.
2. **API Key:** The KEY constant in script.js is pre-configured with a valid OpenWeatherMap credential.
3. **Launch:** Open index.html in any modern web browser (Chrome/Edge/Firefox).
4. **Scan:** Enter a city (e.g., Noida or Delhi) and click Scan to observe the atmospheric data and execution logs.

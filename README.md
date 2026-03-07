# 🌦️ Async Weather Tracker

**Lab Assignment 2 | Web Dev II (Advanced JS & React)**  
A high-performance, **Vanilla JavaScript** weather monitoring system designed to demonstrate the mechanics of the **JavaScript Event Loop, Asynchronous Request Handling, and Persistent Client-Side Storage.**

# 🚀 Features

- **Real-time Weather Intelligence:** Fetches live data (Temp, Humidity, Wind) using the OpenWeatherMap API.
- **Event Loop Visualizer:** An integrated "Cyber-Console" that logs the execution order of:
  - **Synchronous Tasks**
  - **Microtasks** (Promises)
  - **Macrotasks** (`setTimeout`)
- **Search History:** Utilizes `localStorage` to persist search history across sessions.
- **Error Mitigation:** Robust `try...catch` implementation for network failures and invalid city queries.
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

This project serves as a practical demonstration of how JavaScript handles concurrency. When a search is triggered, the execution follows this priority:

1. **Call Stack (Sync):** Immediate execution of "Sync Start" and "Sync End" logs.
2. **Microtask Queue:** Once the stack is clear, the Promise.resolve().then() executes.
3. **Task Queue (Macrotask):** The setTimeout callback is processed after the microtask queue is exhausted.
4. **Async/Await:** The fetch operation is offloaded to the Web API container, allowing the UI to remain responsive while waiting for the data packet.

# 📂 Project Structure

```Plaintext
├── index.html    # Contains Structure
├── style.css     # Contains Neon-Glass Styles
├── script.js     # Contains Logic
└── README.md     # Project Documentation
```

# 🔧 Setup & Installation

1. **Clone the project** or copy the code.
2. **API Key:** The project is pre-configured with a valid OpenWeatherMap API key.
3. **Launch:** Open `index.html` in any modern web browser (Chrome/Edge/Firefox).
4. **Search:** Enter a city like `Noida` or `Delhi` and click Search to observe the atmospheric data and execution logs.

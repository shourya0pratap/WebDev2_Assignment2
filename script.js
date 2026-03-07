const API_KEY = "a6d33c42c42f7cd7aa93a115a6ac6fe0";
const consoleElem = document.getElementById("console");

function logToScreen(msg, type) {
  const div = document.createElement("div");
  div.className = `log-line ${type}`;
  div.innerText = `> ${msg}`;
  consoleElem.appendChild(div);
  consoleElem.scrollTop = consoleElem.scrollHeight;
}

async function fetchWeather(manualCity) {
  const city = manualCity || document.getElementById("cityInput").value;
  if (!city) return;

  consoleElem.innerHTML = ""; // Clear logs for new fetch

  logToScreen("BOOTING SYNC PROCESS", "sync");

  // Schedule Macrotask
  setTimeout(
    () => logToScreen("EXEC: setTimeout (Macrotask Queue)", "macro"),
    0,
  );

  // Schedule Microtask
  Promise.resolve().then(() =>
    logToScreen("EXEC: Promise.resolve (Microtask Queue)", "micro"),
  );

  try {
    logToScreen(`ASYNC: Requesting ${city.toUpperCase()}...`, "async");

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`,
    );

    if (!res.ok) throw new Error("Location Not Found");

    const data = await res.json();
    logToScreen("ASYNC: Packet Received Successfully", "async");

    updateDisplay(data);
    addToHistory(city);
  } catch (err) {
    logToScreen(`FATAL ERROR: ${err.message}`, "async");
    alert(err.message);
  }

  logToScreen("TERMINATING SYNC PROCESS", "sync");
}

function updateDisplay(data) {
  document.getElementById("outCity").innerText =
    `${data.name}, ${data.sys.country}`;
  document.getElementById("outTemp").innerText =
    `${Math.round(data.main.temp)}°C`;
  document.getElementById("outDesc").innerText =
    data.weather[0].description.toUpperCase();
  document.getElementById("outHum").innerText = `${data.main.humidity}%`;
  document.getElementById("outWind").innerText = `${data.wind.speed} m/s`;
}

function addToHistory(city) {
  let history = JSON.parse(localStorage.getItem("weatherLab")) || [];
  if (!history.includes(city)) {
    history.unshift(city);
    if (history.length > 5) history.pop(); // Keep only last 5
    localStorage.setItem("weatherLab", JSON.stringify(history));
    renderHistory();
  }
}

function renderHistory() {
  const box = document.getElementById("history");
  const history = JSON.parse(localStorage.getItem("weatherLab")) || [];
  box.innerHTML = history
    .map((c) => `<span class="chip" onclick="fetchWeather('${c}')">${c}</span>`)
    .join("");
}

window.onload = renderHistory;

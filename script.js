// WeatherNow: Week 2 — Rendering Weather Data with JavaScript
// All temperatures are stored in Celsius and converted only when rendering,
// so switching between °C and °F never causes rounding drift.

const sampleWeather = {
  current: {
    city: "Pune",
    temp: 24,
    condition: "sunny",
    wind: 12,
    humidity: 48
  },
  daily: [
    { date: "2026-12-26", condition: "sunny", max: 26, min: 18 },
    { date: "2026-12-27", condition: "partly-cloudy", max: 25, min: 17 },
    { date: "2026-12-28", condition: "cloudy", max: 22, min: 16 },
    { date: "2026-12-29", condition: "rain", max: 19, min: 14 },
    { date: "2026-12-30", condition: "rain", max: 20, min: 15 },
    { date: "2026-12-31", condition: "partly-cloudy", max: 23, min: 16 },
    { date: "2027-01-01", condition: "sunny", max: 27, min: 18 }
  ]
};

// Active state (kept in memory for Week 2; live API data will plug in during Week 3)
let unit = "C";
const weatherState = {
  current: { ...sampleWeather.current },
  daily: sampleWeather.daily.map((day) => ({ ...day }))
};

// DOM references
const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const searchMessage = document.querySelector("#search-message");
const unitToggle = document.querySelector("#unit-toggle");

const cityTextEl = document.querySelector(".city-text");
const currentTempEl = document.querySelector(".current-temp");
const currentConditionEl = document.querySelector(".current-condition");
const currentIconUseEl = document.querySelector(".current-icon use");
const windSpeedEl = document.querySelector(".wind-speed");
const humidityEl = document.querySelector(".humidity");
const forecastRowEl = document.querySelector(".forecast-row");
const rangeHintEl = document.querySelector(".range-hint");

// Temperature helpers
function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

function convertTemp(celsius) {
  return unit === "F" ? toFahrenheit(celsius) : Math.round(celsius);
}

function formatTemp(celsius, showUnit = false) {
  const value = convertTemp(celsius);
  return showUnit ? `${value}°${unit}` : `${value}°`;
}

// Weather condition helpers
function getWeatherEmoji(condition) {
  const normalized = String(condition).toLowerCase();
  const emojiMap = {
    sunny: "☀️",
    clear: "☀️",
    "partly-cloudy": "⛅",
    cloudy: "☁️",
    overcast: "☁️",
    rain: "🌧️",
    rainy: "🌧️",
    drizzle: "🌦️",
    storm: "⛈️",
    snow: "❄️"
  };
  return emojiMap[normalized] || "🌤️";
}

function getWeatherIconId(condition) {
  const normalized = String(condition).toLowerCase();
  if (normalized === "sunny" || normalized === "clear") return "icon-sun";
  if (normalized === "partly-cloudy") return "icon-partly-cloudy";
  if (normalized === "cloudy" || normalized === "overcast") return "icon-cloud";
  if (normalized === "rain" || normalized === "rainy" || normalized === "drizzle" || normalized === "storm") {
    return "icon-rain";
  }
  return "icon-partly-cloudy";
}

function getWeatherLabel(condition) {
  const normalized = String(condition).toLowerCase();
  const labelMap = {
    sunny: "Sunny",
    clear: "Clear",
    "partly-cloudy": "Partly cloudy",
    cloudy: "Cloudy",
    overcast: "Overcast",
    rain: "Rainy",
    rainy: "Rainy",
    drizzle: "Drizzle",
    storm: "Thunderstorm",
    snow: "Snow"
  };
  return labelMap[normalized] || "Mild";
}

function getThemeCondition(condition) {
  const normalized = String(condition).toLowerCase();
  if (normalized === "sunny" || normalized === "clear") return "sunny";
  if (normalized === "partly-cloudy") return "partly-cloudy";
  if (normalized === "cloudy" || normalized === "overcast") return "cloudy";
  if (normalized === "rain" || normalized === "rainy" || normalized === "drizzle" || normalized === "storm") {
    return "rain";
  }
  return "sunny";
}

function getDayName(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short"
  });
}

// Stretch goal: adapt page mood and hero palette to current weather condition
function applyConditionTheme(condition) {
  document.body.dataset.condition = getThemeCondition(condition);
}

// Feedback helper for search validation and status messages
function showSearchMessage(text, type = "error") {
  searchMessage.textContent = text;
  searchMessage.dataset.type = type;
  searchMessage.hidden = false;
}

function clearSearchMessage() {
  searchMessage.textContent = "";
  searchMessage.hidden = true;
  delete searchMessage.dataset.type;
}

// Render functions
function renderCurrent(data) {
  cityTextEl.textContent = data.city;
  currentTempEl.textContent = formatTemp(data.temp, true);
  currentConditionEl.textContent = `${getWeatherEmoji(data.condition)} ${getWeatherLabel(data.condition)}`;
  currentIconUseEl.setAttribute("href", `#${getWeatherIconId(data.condition)}`);
  windSpeedEl.textContent = `${data.wind} km/h`;
  humidityEl.textContent = `${data.humidity}%`;

  applyConditionTheme(data.condition);
}

function renderForecast(days) {
  if (!Array.isArray(days) || days.length === 0) {
    forecastRowEl.innerHTML = "";
    rangeHintEl.textContent = "";
    return;
  }

  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));
  const span = weekMax - weekMin || 1;

  rangeHintEl.textContent = `${formatTemp(weekMin)} – ${formatTemp(weekMax)} week range`;

  forecastRowEl.innerHTML = days
    .map((day) => {
      const dayName = getDayName(day.date);
      const iconId = getWeatherIconId(day.condition);
      const label = getWeatherLabel(day.condition);

      return `
        <article class="forecast-card" aria-label="${dayName}: ${label}, high ${formatTemp(day.max, true)}, low ${formatTemp(day.min, true)}">
          <p class="forecast-day">${dayName}</p>
          <span class="forecast-icon" aria-hidden="true">
            <svg><use href="#${iconId}"></use></svg>
          </span>
          <p class="forecast-temps">
            <span class="temp-max">${formatTemp(day.max)}</span>
            <span class="temp-min">${formatTemp(day.min)}</span>
          </p>
          <span class="temp-bar" aria-hidden="true"></span>
        </article>
      `;
    })
    .join("");

  // Compute each day's relative temperature bar span dynamically
  const bars = forecastRowEl.querySelectorAll(".temp-bar");
  days.forEach((day, index) => {
    const startPercent = Math.round(((day.min - weekMin) / span) * 100);
    const endPercent = Math.round(((day.max - weekMin) / span) * 100);
    bars[index].style.setProperty("--bar-start", `${startPercent}%`);
    bars[index].style.setProperty("--bar-end", `${Math.max(endPercent, startPercent + 8)}%`);
  });
}

function updateUnitToggleUI() {
  const isFahrenheit = unit === "F";
  unitToggle.setAttribute("aria-pressed", String(isFahrenheit));
  unitToggle.setAttribute(
    "aria-label",
    isFahrenheit ? "Switch temperature unit to Celsius" : "Switch temperature unit to Fahrenheit"
  );

  unitToggle.querySelectorAll(".unit-option").forEach((option) => {
    option.classList.toggle("is-active", option.dataset.unit === unit);
  });
}

function renderDashboard() {
  renderCurrent(weatherState.current);
  renderForecast(weatherState.daily);
  updateUnitToggleUI();
}

// Event listeners
unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  renderDashboard();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = cityInput.value.trim();

  if (!query) {
    showSearchMessage("Please enter a city name before searching.", "error");
    cityInput.focus();
    return;
  }

  weatherState.current.city = query;
  renderCurrent(weatherState.current);
  showSearchMessage(`Showing sample weather for "${query}". Live Open-Meteo data arrives in Week 3.`, "info");
  cityInput.value = "";
});

cityInput.addEventListener("input", () => {
  if (searchMessage.dataset.type === "error" && cityInput.value.trim().length > 0) {
    clearSearchMessage();
  }
});

// Initial render
renderDashboard();

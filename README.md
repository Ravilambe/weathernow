# WeatherNow: City Weather Dashboard

A weather dashboard where you search for a city and see its current weather and a 7-day forecast. Built with HTML, CSS and vanilla JavaScript as part of the **SkillMe Web Development Internship**.

## Completed Milestones

### Week 1: Layout
- Labelled search form with search icon, text input and Search button
- Hero current-weather card showing city, temperature, condition, icon, wind speed and humidity
- Reusable inline SVG weather icon sprite (zero external image assets)
- Responsive flexbox layout with CSS variables, `gap`, `:focus-visible` outlines and horizontal scroll (`overflow-x: auto`) on narrow screens

### Week 2: Rendering Weather Data with JavaScript
- `sampleWeather` data object with `current` object and 7-day `daily` array (all temperatures stored in Celsius)
- Dynamic rendering via `renderCurrent(data)` and `renderForecast(days)` using template literals — zero hard-coded forecast cards in `index.html`
- Reusable helpers: `toFahrenheit(c)`, `formatTemp()`, `getWeatherEmoji(condition)`, `getWeatherIconId()`, `getWeatherLabel()` and `getDayName()` (`en-IN` weekday formatting)
- Accessible **°C / °F toggle button** that re-renders every temperature on the page without rounding drift
- Search form handling with `preventDefault()`, inline empty-input validation message, and live city name updates
- Dynamic weekly temperature range bars calculated from the active `daily` array
- **Stretch goal:** page background and hero palette automatically adapt to the current weather condition (`sunny`, `partly-cloudy`, `cloudy`, `rain`)

## Upcoming
- **Week 3:** Live weather from the Open-Meteo API (`fetch`, `async`/`await`, loading and error states)
- **Week 4:** Saved favourite cities (`localStorage`), final responsive polish and deployment

## Running it locally

1. Clone this repository: `git clone https://github.com/Ravilambe/weathernow.git`
2. Open `index.html` in any browser (no build step or API key required).
3. Try toggling **°C / °F**, submitting an empty search, searching a city name, or editing `sampleWeather` in `script.js` and refreshing.

## Files

- `index.html`: semantic page structure, unit toggle and SVG icon sprite (forecast cards rendered by JS)
- `style.css`: design tokens, condition-based themes, layout and responsive breakpoints
- `script.js`: sample weather data, helper functions, DOM renderers and event handlers

## Screenshot

_Add Week 2 screenshots or a short demo GIF here before submitting._

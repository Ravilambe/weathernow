# WeatherNow: City Weather Dashboard

A weather dashboard where you search for a city and see its current weather and a 7-day forecast. Built with HTML, CSS and vanilla JavaScript as part of the **SkillMe Web Development Internship**.

## Week 1: Layout

- Labelled search form with search icon, text input and Search button
- Hero current-weather card showing city, temperature, condition, weather icon, wind speed and humidity
- Row of seven consistent forecast cards (`.forecast-card`) with day, custom inline SVG weather icon, high/low temperatures and relative weekly range bar
- Styled entirely with CSS (`style.css`) using flexbox, `gap` and CSS custom properties — zero inline styles in `index.html`
- Responsive layout with smooth horizontal scrolling (`overflow-x: auto`) on narrow screens
- Accessible, visible keyboard focus styles (`:focus-visible`) and `prefers-reduced-motion` support

Data is sample data for Week 1. Dynamic rendering (Week 2), live Open-Meteo API integration (Week 3) and saved cities with deployment (Week 4) will be built in this same repository.

## Running it locally

1. Clone or download this repository.
2. Open `index.html` in any web browser (no build step or API key required).

## Files

- `index.html`: semantic page structure and reusable inline SVG icon sprite
- `style.css`: design tokens, layout, responsive breakpoints and weather icons styling
- `script.js`: placeholder for Week 2 JavaScript

## Screenshot

_Add a screenshot or short demo GIF here before submitting._

import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import './App.css';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const weatherBackgrounds = {
  Clear: 'clear-bg',
  Clouds: 'clouds-bg',
  Rain: 'rainy-bg',
  Drizzle: 'drizzle-bg',
  Thunderstorm: 'thunderstorm-bg',
  Snow: 'snow-bg',
  Mist: 'mist-bg',
  Smoke: 'mist-bg',
  Haze: 'mist-bg',
  Dust: 'mist-bg',
  Fog: 'mist-bg',
  Sand: 'mist-bg',
  Ash: 'mist-bg',
  Squall: 'thunderstorm-bg',
  Tornado: 'thunderstorm-bg',
};

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [bgClass, setBgClass] = useState('default-bg');

  useEffect(() => {
    if (weather) {
      const condition = weather.weather[0].main;
      setBgClass(weatherBackgrounds[condition] || 'default-bg');
    } else {
      setBgClass('default-bg');
    }
  }, [weather]);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }
    setError('');
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error('City not found');
      const data = await res.json();
      setWeather(data);
      setCity('');
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className={`app ${bgClass}`}>
      <header>
        <h1>Weather Forecast</h1>
      </header>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="City name"
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
      <footer>
        <p>Powered by OpenWeatherMap API</p>
      </footer>
    </div>
  );
}

import React from 'react';
import './WeatherCard.css';

export default function WeatherCard({ weather }) {
  const { name, sys, main, weather: weatherDetails, wind } = weather;
  const iconUrl = `https://openweathermap.org/img/wn/${weatherDetails[0].icon}@4x.png`;

  return (
    <section className="weather-card" aria-label={`Weather details for ${name}`}>
      <header>
        <h2>{name}, {sys.country}</h2>
        <p className="desc">{weatherDetails[0].description}</p>
      </header>
      <div className="weather-main">
        <img src={iconUrl} alt={weatherDetails[0].description} />
        <p className="temp">{Math.round(main.temp)}°C</p>
      </div>
      <div className="weather-info">
        <div><strong>Feels like:</strong> {Math.round(main.feels_like)}°C</div>
        <div><strong>Humidity:</strong> {main.humidity}%</div>
        <div><strong>Wind Speed:</strong> {wind.speed} m/s</div>
        <div><strong>Pressure:</strong> {main.pressure} hPa</div>
      </div>
    </section>
  );
}

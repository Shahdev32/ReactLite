import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InfoBox from "./InfoBox";
import "./SearchBox.css";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [weatherInfo, setWeatherInfo] = useState(null);

  const getWeatherInfo = async () => {
    if (!city.trim()) return;

    try {
      // 1) Get coordinates from city using free geocode API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoJson = await geoRes.json();

      if (!geoJson.results || geoJson.results.length === 0) {
        alert("City not found!");
        return;
      }

      const { latitude, longitude, name } = geoJson.results[0];

      // 2) Get weather from Open‑Meteo
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherJson = await weatherRes.json();

      const result = {
        city: name,
        temp: weatherJson.current_weather.temperature,
        windspeed: weatherJson.current_weather.windspeed,
        weathercode: weatherJson.current_weather.weathercode,
      };

      setWeatherInfo(result);
    } catch (err) {
      console.error(err);
      alert("Error getting weather.");
    }
  };

  return (
    <div className="search-container">
      <h2>Search Weather Without API Key 💧</h2>

      <TextField
        label="Enter city"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={getWeatherInfo}
        style={{ marginLeft: "10px" }}
      >
        Search
      </Button>

      {weatherInfo && <InfoBox info={weatherInfo} />}
    </div>
  );
}

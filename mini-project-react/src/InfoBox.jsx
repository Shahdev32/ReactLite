import React from "react";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  return (
    <div className="info-box">
      <h3>Weather in {info.city}</h3>
      <p>Temperature: {info.temp} °C</p>
      <p>Wind speed: {info.windspeed} km/h</p>
      <p>Weather code: {info.weathercode}</p>
      <small>(weather code meaning can be mapped if needed)</small>
    </div>
  );
}

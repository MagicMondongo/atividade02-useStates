import { useState } from "react";

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState("");
  const fahrenheit = celsius !== "" ? (parseFloat(celsius) * 9/5 + 32).toFixed(2) : "";

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Conversor de Temperatura</h2>
      <label>
        Celsius:{" "}
        <input
          type="number"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          placeholder="Digite a temperatura"
        />
      </label>
      {celsius !== "" && (
        <p>
          {celsius}°C = {fahrenheit}°F
        </p>
      )}
    </div>
  );
}
export default ConversorTemperatura;

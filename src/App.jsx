import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("weather");

  // WEATHER STATES
  const [city, setCity] = useState("Hyderabad");
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherError, setWeatherError] = useState(null);

  // CURRENCY STATES
  const [amount, setAmount] = useState(1000);
  const [toCurrency, setToCurrency] = useState("USD");
  const [converted, setConverted] = useState(null);
  const [loadingConvert, setLoadingConvert] = useState(false);
  const [convertError, setConvertError] = useState(null);

  // QUOTE STATES
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(false);

  // FETCH WEATHER
  const getWeather = async (e) => {
    e.preventDefault();
    setLoadingWeather(true);
    setWeatherError(null);
    setWeather(null);
    try {
      const apiKey = "YOUR_OPENWEATHER_API_KEY"; // <- Replace with your OpenWeather key https://openweathermap.org/api
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch weather");
      setWeather(data);
    } catch (err) {
      setWeatherError(err.message);
    } finally {
      setLoadingWeather(false);
    }
  };

  // FETCH CONVERSION
  const convertCurrency = async (e) => {
    e.preventDefault();
    setLoadingConvert(true);
    setConverted(null);
    setConvertError(null);
    try {
      const url = `https://api.exchangerate.host/convert?from=INR&to=${toCurrency}&amount=${amount}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok || !data.result)
        throw new Error("Failed to fetch conversion");
      setConverted(data);
    } catch (err) {
      setConvertError(err.message);
    } finally {
      setLoadingConvert(false);
    }
  };

  // FETCH QUOTE
  const getQuote = async () => {
    setLoadingQuote(true);
    try {
      const res = await fetch("https://type.fit/api/quotes");
      const data = await res.json();
      const random = data[Math.floor(Math.random() * data.length)];
      setQuote(random);
    } catch {
      setQuote({
        text: "The harder you work for something, the greater you’ll feel when you achieve it.",
        author: "Unknown",
      });
    } finally {
      setLoadingQuote(false);
    }
  };

  return (
    <div className="app">
      <h1 className="title">🌐 InfoHub — ByteXL Challenge</h1>

      {/* Navigation Tabs */}
      <div className="tabs">
        <button
          className={tab === "weather" ? "active" : ""}
          onClick={() => setTab("weather")}
        >
          Weather
        </button>
        <button
          className={tab === "currency" ? "active" : ""}
          onClick={() => setTab("currency")}
        >
          Currency
        </button>
        <button
          className={tab === "quote" ? "active" : ""}
          onClick={() => setTab("quote")}
        >
          Quotes
        </button>
      </div>

      {/* WEATHER TAB */}
      {tab === "weather" && (
        <div className="card">
          <form onSubmit={getWeather}>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city"
            />
            <button type="submit">Get Weather</button>
          </form>

          {loadingWeather && <p>Loading...</p>}
          {weatherError && <p className="error">{weatherError}</p>}

          {weather && (
            <div className="result">
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>
              <p>
                🌡️ {weather.main.temp}°C (feels like {weather.main.feels_like}°C)
              </p>
              <p>🌤️ {weather.weather[0].description}</p>
              <img
                alt="icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              />
            </div>
          )}
        </div>
      )}

      {/* CURRENCY TAB */}
      {tab === "currency" && (
        <div className="card">
          <form onSubmit={convertCurrency}>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
            <button type="submit">Convert</button>
          </form>

          {loadingConvert && <p>Converting...</p>}
          {convertError && <p className="error">{convertError}</p>}
          {converted && (
            <div className="result">
              <p>
                💰 {amount} INR ={" "}
                <strong>
                  {converted.result.toFixed(2)} {toCurrency}
                </strong>
              </p>
              <p className="small">
                Rate: {converted.info.rate.toFixed(3)} | Date: {converted.date}
              </p>
            </div>
          )}
        </div>
      )}

      {/* QUOTE TAB */}
      {tab === "quote" && (
        <div className="card">
          <button onClick={getQuote}>Get Motivational Quote</button>
          {loadingQuote && <p>Loading...</p>}
          {quote && (
            <blockquote className="quote">
              “{quote.text}”
              <footer>— {quote.author || "Unknown"}</footer>
            </blockquote>
          )}
        </div>
      )}

      <footer>🚀 Built by Naveen | React Single File</footer>
    </div>
  );
}

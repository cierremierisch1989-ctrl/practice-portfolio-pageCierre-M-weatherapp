import { useEffect, useRef, useState } from "react";

const weatherData = {
  NewYork: {
    summary: "Sunny, 25°C",
    details: "Clear skies throughout the day with mild temperatures.",
  },
  London: {
    summary: "Cloudy, 18°C",
    details: "Overcast with occasional light rain in the afternoon.",
  },
  Tokyo: {
    summary: "Rainy, 22°C",
    details: "Continuous rain expected throughout the day.",
  },
};

function CityForecast({ city, onBack }) {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const detailsRef = useRef(null);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const data = weatherData[city] || null;
      setForecast(data);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [city]);

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return <p className="loading">Loading forecast for {city}...</p>;
  }

  if (!forecast) {
    return (
      <div className="city-forecast">
        <p className="not-found">
          No weather data found for "{city}". Please choose another city.
        </p>
        <button onClick={onBack}>Back to City List</button>
      </div>
    );
  }

  return (
    <div className="city-forecast">
      <h2>Forecast for {city}</h2>
      <p className="summary">{forecast.summary}</p>

      <button onClick={scrollToDetails}>View Details</button>
      <button onClick={onBack}>Back to City List</button>

      <div className="spacer"></div>

      <div className="details" ref={detailsRef}>
        <h3>Detailed Forecast</h3>
        <p>{forecast.details}</p>
      </div>
    </div>
  );
}

export default CityForecast;
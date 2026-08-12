import { useState } from "react";
import CityList from "./CityList";
import CityForecast from "./CityForecast";
import "./App.css";

const cities = ["NewYork", "London", "Tokyo"];

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <CityList cities={cities} onSelectCity={setSelectedCity} />

      {selectedCity && (
        <CityForecast
          city={selectedCity}
          onBack={() => setSelectedCity(null)}
        />
      )}
    </div>
  );
}

export default App;
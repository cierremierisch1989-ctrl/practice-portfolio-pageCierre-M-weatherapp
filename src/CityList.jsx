function CityList({ cities, onSelectCity }) {
  return (
    <div className="city-list">
      <h2>Select a City</h2>
      <ul>
        {cities.map((city) => (
          <li key={city}>
            <button onClick={() => onSelectCity(city)}>{city}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CityList;
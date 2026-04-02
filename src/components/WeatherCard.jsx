function WeatherCard({ weather }) {
  const { name, main, weather: details, wind } = weather;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <p className="description">{details[0].description}</p>
      <p className="temp">{Math.round(main.temp)}℃</p>
      <div className="details">
        <span>体感{Math.round(main.feels_like)}℃</span>
        <span>湿度{main.humidity}%</span>
        <span>風速{wind.speed}m/s</span>
      </div>
    </div>
  );
}

export default WeatherCard;
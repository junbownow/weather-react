function WeatherCard({ weather }) {
  const { name, main, weather: details, wind } = weather;
  const icon = details[0].icon;

  return (
    <div className="weather-card">
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={details[0].description} />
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
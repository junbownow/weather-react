function WeatherCard({ weather, forecast }) {
  const { name, main, weather: details, wind } = weather;
  const icon = details[0].icon;

  const dailyForecast = forecast ? Object.values(
    forecast.list.reduce((acc, item) => {
      const date = item.dt_txt.split(' ')[0];
      if (!acc[date]) acc[date] = [];
      acc[date].push(item);
      return acc;
    }, {})
  ).slice(1, 6) : [];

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
      <div className="forecast">
        {dailyForecast.map((dayItems, index) => {
          const date = new Date(dayItems[0].dt_txt);
          const maxTemp = Math.round(Math.max(...dayItems.map(i => i.main.temp_max)));
          const minTemp = Math.round(Math.min(...dayItems.map(i => i.main.temp_min)));
          const icon = dayItems[0].weather[0].icon;
          const description = dayItems[0].weather[0].description;
          return (
            <div key={index} className="forecast-item">
              <p>{date.getMonth() + 1}/{date.getDate()}</p>
              <img src={`https://openweathermap.org/img/wn/${icon}.png`} alt={description} />
              <p>{maxTemp}℃ / {minTemp}℃</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WeatherCard;
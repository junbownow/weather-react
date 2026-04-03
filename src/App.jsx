import { useState } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';

function App() {
  // 必要なstateの準備
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState(null);

  // APIキーの読み込み
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  // fetchWeather関数（都市名で検索）
  const fetchWeather = async () => {
    // バリデーション
    if (!city.trim()) return;

    // stateのリセット
    setLoading(true);
    setError('');
    setWeather(null);

    // 非同期処理
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ja`);

      if (!res.ok) {
        throw new Error('都市が見つかりませんでした');
      }

      const data = await res.json();
      setWeather(data);

      const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ja`);
      const forecastData = await forecastRes.json();
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // fetchWeatherByLocation関数（現在地で検索）
  const fetchWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError('お使いのブラウザはGeoLocationに対応していません');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=ja`);
          if (!res.ok) throw new Error('転記情報は取得できませんでした');

          const data = await res.json();
          setWeather(data);

          const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=ja`);
          const forecastData = await forecastRes.json();
          setForecast(forecastData);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('位置情報の取得が許可されませんでした');
        setLoading(false);
      }
    );
  };

  return (
    <div className="app">
      <h1>天気アプリ</h1>
      <div className="search-box">
        <input type="text" placeholder="都市名を入力（例：Tokyo）" value={city} onChange={(e) => setCity(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && fetchWeather()} />
        <button onClick={fetchWeather}>検索</button>
        <button onClick={fetchWeatherByLocation}>現在地</button>
      </div>

      {loading && <p>読み込み中...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} forecast={forecast} />}
    </div>
  );
}

export default App;

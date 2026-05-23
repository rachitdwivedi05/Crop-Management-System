const fallbackWeather = {
  current: {
    temperature: '24 C',
    condition: 'Clear skies',
    humidity: '64%',
    windSpeed: '11 km/h',
    rainProbability: '18%',
  },
  forecast: [
    { day: 'Mon', temp: '25 C', rain: '12%', icon: 'sun' },
    { day: 'Tue', temp: '27 C', rain: '8%', icon: 'sun' },
    { day: 'Wed', temp: '24 C', rain: '48%', icon: 'rain' },
    { day: 'Thu', temp: '22 C', rain: '64%', icon: 'rain' },
    { day: 'Fri', temp: '26 C', rain: '16%', icon: 'cloud' },
    { day: 'Sat', temp: '28 C', rain: '6%', icon: 'sun' },
    { day: 'Sun', temp: '29 C', rain: '10%', icon: 'sun' },
  ],
};

export async function getWeatherByCity(city = 'Bengaluru') {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) return fallbackWeather;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) return fallbackWeather;
  const payload = await response.json();

  return {
    ...fallbackWeather,
    current: {
      temperature: `${Math.round(payload.main.temp)} C`,
      condition: payload.weather?.[0]?.description || fallbackWeather.current.condition,
      humidity: `${payload.main.humidity}%`,
      windSpeed: `${Math.round(payload.wind.speed * 3.6)} km/h`,
      rainProbability: fallbackWeather.current.rainProbability,
    },
  };
}

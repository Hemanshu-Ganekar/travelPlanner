import axios from "axios";

const BASE = "https://api.openweathermap.org/data/2.5";

export const getWeather = async (city) => {
  const { data } = await axios.get(`${BASE}/weather`, {
    params: {
      q: city,
      appid: process.env.OPENWEATHER_API_KEY,
      units: "metric",
    },
  });

  return {
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather[0].main,
    description: data.weather[0].description,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
  };
};

export const getForecast = async (city) => {
  const { data } = await axios.get(`${BASE}/forecast`, {
    params: {
      q: city,
      appid: process.env.OPENWEATHER_API_KEY,
      units: "metric",
      cnt: 40, // 5 days × 8 intervals
    },
  });

  // Group by date and take midday reading
  const byDate = {};
  for (const item of data.list) {
    const date = item.dt_txt.split(" ")[0];
    if (!byDate[date] || item.dt_txt.includes("12:00")) {
      byDate[date] = {
        date,
        temperature: Math.round(item.main.temp),
        condition: item.weather[0].main,
        description: item.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
      };
    }
  }

  return Object.values(byDate).slice(0, 5);
};

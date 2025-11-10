import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Add this debug log
console.log('API Key:', API_KEY);
console.log('Env variables:', import.meta.env);

export const weatherApi = {
  async getCurrentWeather(city) {
    try {
      console.log('Fetching weather for:', city); // Debug log
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric', 
          lang: 'en'
        }
      });
      console.log('Weather data received:', response.data); // Debug log
      return response.data;
    } catch (error) {
      console.error('API Error:', error.response?.data || error.message); // Debug log
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  },

  async getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
};
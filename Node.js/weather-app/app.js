// app.js

// Step 1: Import required modules
const express = require('express');
require('dotenv').config();

// Step 2: Initialize express app
const app = express();
const PORT = 3000;

// Step 3: Async function to fetch weather data
async function getWeather(city) {
   try {
      const response = await fetch(
         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
         return { error: data.message || "City not found" };
      }

      return {
         city: data.name,
         country: data.sys.country,
         temperature: data.main.temp,
         feels_like: data.main.feels_like,
         humidity: data.main.humidity,
         pressure: data.main.pressure,
         forecast: data.weather[0].description,
         windSpeed: data.wind.speed
      };

   } catch (error) {
      console.error("Error fetching weather:", error.message);
      return { error: "Failed to fetch weather data" };
   }
}

// Step 4: Web server route
app.get('/weather', async (req, res) => {
   const city = req.query.city || "Devanahalli"; // default city
   const weatherData = await getWeather(city);  // async call
   res.json(weatherData);                       // send JSON response
});

// Step 5: Start the server
app.listen(PORT, () => {
   console.log(`Weather app running on port ${PORT}`);
});
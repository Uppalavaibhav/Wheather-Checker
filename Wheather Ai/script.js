const weatherCodeMap = {
  0: "☀️ Clear Sky",
  1: "🌤 Mainly Clear",
  2: "⛅ Partly Cloudy",
  3: "☁️ Overcast",
  45: "🌫 Fog",
  51: "🌦 Light Drizzle",
  61: "🌧 Light Rain",
  63: "🌧 Moderate Rain",
  65: "🌧 Heavy Rain",
  71: "❄️ Snowfall",
  80: "🌦 Rain Showers",
  95: "⛈ Thunderstorm",
};

// Telangana District Coordinates
const districtCoords = {
  Hyderabad: { lat: 17.385, lon: 78.4867 },
  Warangal: { lat: 17.9784, lon: 79.5941 },
  Karimnagar: { lat: 18.4386, lon: 79.1288 },
  Nizamabad: { lat: 18.6725, lon: 78.0941 },
  Khammam: { lat: 17.2473, lon: 80.1514 },
  Nalgonda: { lat: 17.0544, lon: 79.2674 },
  Mahabubnagar: { lat: 16.748, lon: 78.0036 },
  Adilabad: { lat: 19.666, lon: 78.532 },
  Medak: { lat: 18.0466, lon: 78.2652 },
  Siddipet: { lat: 18.1048, lon: 78.849 },
  Kamareddy: { lat: 18.320, lon: 78.340 },
  Mancherial: { lat: 18.871, lon: 79.4448 },
  Jagtial: { lat: 18.7995, lon: 78.9355 },
  Vikarabad: { lat: 17.3381, lon: 77.9042 },
  Sangareddy: { lat: 17.6248, lon: 78.0863 },
  BhadradriKothagudem: { lat: 17.5516, lon: 80.6174 },
};

async function getWeather() {
  const district = document.getElementById("districtSelect").value;
  const error = document.getElementById("error");
  const card = document.getElementById("weatherCard");

  if (!district) {
    error.textContent = "⚠️ Please select a district!";
    card.classList.add("hidden");
    return;
  }

  error.textContent = "⏳ Fetching weather data...";
  card.classList.add("hidden");

  const { lat, lon } = districtCoords[district];
  const apiURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const res = await fetch(apiURL);
    const data = await res.json();

    if (!data.current_weather) {
      throw new Error("Weather data not available");
    }

    const weather = data.current_weather;
    const desc = weatherCodeMap[weather.weathercode] || "🌦 Weather Info";

    document.getElementById("cityName").textContent = `${district}, Telangana`;
    document.getElementById("temperature").textContent = `🌡 Temperature: ${weather.temperature}°C`;
    document.getElementById("wind").textContent = `💨 Wind Speed: ${weather.windspeed} km/h`;
    document.getElementById("description").textContent = desc;

    card.classList.remove("hidden");
    error.textContent = "";
  } catch (err) {
    error.textContent = "❌ Error fetching data. Please try again.";
    console.error(err);
  }
}

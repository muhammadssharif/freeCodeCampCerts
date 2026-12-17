const citySelect = document.getElementById("city-select");
const getWeatherBtn = document.getElementById("get-weather-btn");
const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationName = document.getElementById("location");

function formatValue(value, suffix = "") {
  return value ? `${value}${suffix}` : "N/A";
}

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );

    if (!response.ok) {
      alert("Something went wrong, please try again later");
      return;
    }

    return await response.json();
  } catch (error) {
    console.log(error);
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  if (!data) {
    return;
  }

  weatherIcon.src = data.weather?.[0]?.icon || "";
  weatherMain.textContent = data.weather?.[0]?.main || "N/A";
  mainTemperature.textContent = formatValue(data.main?.temp, "°C");
  feelsLike.textContent = formatValue(data.main?.feels_like, "°C");
  humidity.textContent = formatValue(data.main?.humidity, "%");
  wind.textContent = formatValue(data.wind?.speed, " m/s");
  windGust.textContent = formatValue(data.wind?.gust, " m/s");
  locationName.textContent = data.name || "N/A";
}

getWeatherBtn.addEventListener("click", () => {
  if (!citySelect.value) {
    return;
  }

  showWeather(citySelect.value);
});

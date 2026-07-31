const API_KEY = "4eab3322892d44d1919145719263007";
const API_URL = "https://api.weatherapi.com/v1/current.json";

const form = document.getElementById("weatherForm");
const input = document.getElementById("locationInput");
const statusEl = document.getElementById("status");
const card = document.getElementById("weatherCard");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const location = input.value.trim();
  if (!location) return;

  statusEl.textContent = "Loading weather...";
  card.classList.add("hidden");

  try {
    const url = `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.error?.message || "Could not find that location.");
    }

    showWeather(data);
    statusEl.textContent = "";
  } catch (error) {
    statusEl.textContent = error.message;
  }
});

function showWeather(data) {
  const { location, current } = data;

  document.getElementById("locationName").textContent =
    `${location.name}, ${location.country}`;

  document.getElementById("localTime").textContent =
    `Local time: ${location.localtime}`;

  document.getElementById("conditionIcon").src =
    current.condition.icon.startsWith("//")
      ? `https:${current.condition.icon}`
      : current.condition.icon;

  document.getElementById("conditionIcon").alt = current.condition.text;
  document.getElementById("temperature").textContent = Math.round(current.temp_c);
  document.getElementById("condition").textContent = current.condition.text;
  document.getElementById("feelsLike").textContent = Math.round(current.feelslike_c);
  document.getElementById("humidity").textContent = `${current.humidity}%`;
  document.getElementById("wind").textContent = `${current.wind_kph} kph`;
  document.getElementById("pressure").textContent = `${current.pressure_mb} mb`;
  document.getElementById("cloud").textContent = `${current.cloud}%`;
  document.getElementById("visibility").textContent = `${current.vis_km} km`;
  document.getElementById("uv").textContent = current.uv;

  card.classList.remove("hidden");
}

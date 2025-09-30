const weatherData = [
  {
    city: "Seattle",
    emoji: "☁️",
    description: "Cloudy with light drizzle",
    tempC: 12,
    feelsC: 11,
    humidity: 82,
    windKph: 14,
    pressure: 1014,
    visibilityKm: 8,
    sunrise: "06:45",
    sunset: "19:12",
    forecast: [
      { day: "Tue", emoji: "🌧️", hiC: 13, loC: 9 },
      { day: "Wed", emoji: "⛅", hiC: 15, loC: 10 },
      { day: "Thu", emoji: "🌦️", hiC: 14, loC: 9 },
    ],
  },
  {
    city: "San Francisco",
    emoji: "🌁",
    description: "Cool and foggy",
    tempC: 15,
    feelsC: 15,
    humidity: 78,
    windKph: 10,
    pressure: 1018,
    visibilityKm: 10,
    sunrise: "07:02",
    sunset: "19:34",
    forecast: [
      { day: "Tue", emoji: "🌫️", hiC: 16, loC: 12 },
      { day: "Wed", emoji: "☀️", hiC: 18, loC: 13 },
      { day: "Thu", emoji: "⛅", hiC: 17, loC: 12 },
    ],
  },
  {
    city: "Miami",
    emoji: "☀️",
    description: "Sunny and warm",
    tempC: 28,
    feelsC: 30,
    humidity: 70,
    windKph: 18,
    pressure: 1010,
    visibilityKm: 16,
    sunrise: "06:25",
    sunset: "19:15",
    forecast: [
      { day: "Tue", emoji: "☀️", hiC: 30, loC: 25 },
      { day: "Wed", emoji: "⛈️", hiC: 29, loC: 26 },
      { day: "Thu", emoji: "🌦️", hiC: 28, loC: 25 },
    ],
  },
  {
    city: "London",
    emoji: "🌦️",
    description: "Light showers",
    tempC: 9,
    feelsC: 7,
    humidity: 85,
    windKph: 12,
    pressure: 1020,
    visibilityKm: 9,
    sunrise: "06:58",
    sunset: "18:38",
    forecast: [
      { day: "Tue", emoji: "🌧️", hiC: 11, loC: 7 },
      { day: "Wed", emoji: "🌦️", hiC: 12, loC: 8 },
      { day: "Thu", emoji: "⛅", hiC: 13, loC: 9 },
    ],
  },
];

let useF = false;
const cityEl = document.getElementById("city");
const emojiEl = document.getElementById("emoji");
const cityNameEl = document.getElementById("cityName");
const descEl = document.getElementById("desc");
const tempEl = document.getElementById("temp");
const feelsEl = document.getElementById("feels");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const pressureEl = document.getElementById("pressure");
const visEl = document.getElementById("vis");
const sunriseEl = document.getElementById("sunrise");
const sunsetEl = document.getElementById("sunset");
const forecastEl = document.getElementById("forecast");
const toggleBtn = document.getElementById("toggleUnit");
const randomBtn = document.getElementById("random");

function cToF(c) {
  return Math.round((c * 9) / 5 + 32);
}
function formatTemp(c) {
  return useF ? cToF(c) + "°F" : c + "°C";
}

function initCities() {
  weatherData.forEach((w, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = w.city;
    cityEl.appendChild(opt);
  });
  cityEl.selectedIndex = 0;
  renderCity(0);
}

function renderCity(index) {
  const w = weatherData[index];
  if (!w) return;
  emojiEl.textContent = w.emoji;
  cityNameEl.textContent = w.city;
  descEl.textContent = w.description;
  tempEl.textContent = formatTemp(w.tempC);
  feelsEl.textContent = formatTemp(w.feelsC);
  humidityEl.textContent = w.humidity + "%";
  windEl.textContent = w.windKph + " km/h";
  pressureEl.textContent = w.pressure + " hPa";
  visEl.textContent = w.visibilityKm + " km";
  sunriseEl.textContent = w.sunrise;
  sunsetEl.textContent = w.sunset;

  // forecast
  forecastEl.innerHTML = "";
  w.forecast.forEach((d) => {
    const div = document.createElement("div");
    div.className = "day";
    const hi = useF ? cToF(d.hiC) : d.hiC;
    const lo = useF ? cToF(d.loC) : d.loC;
    div.innerHTML = `<div style="font-weight:600">${d.day}</div>
                         <div style="font-size:20px">${d.emoji}</div>
                         <div class="meta">${hi}° / ${lo}°</div>`;
    forecastEl.appendChild(div);
  });
}

cityEl.addEventListener("change", (e) => renderCity(Number(e.target.value)));
toggleBtn.addEventListener("click", () => {
  useF = !useF;
  toggleBtn.textContent = useF ? "Show °C" : "Show °F";
  renderCity(Number(cityEl.value));
});
randomBtn.addEventListener("click", () => {
  const i = Math.floor(Math.random() * weatherData.length);
  cityEl.value = i;
  renderCity(i);
});

initCities();

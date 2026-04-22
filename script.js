const apiKey = "dab97358dc9b4399958220236262204";

async function getWeather(city) {
  const location = city || document.getElementById("cityInput").value;

  if (!location) {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=no`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeather(data);

  } catch (error) {
    document.getElementById("weatherResult").innerHTML =
      `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

function displayWeather(data) {
  const container = document.getElementById("weatherResult");

  container.innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <p><strong>Region:</strong> ${data.location.region}</p>
    <p><strong>Local Time:</strong> ${data.location.localtime}</p>

    <h3>🌡 Current Weather</h3>
    <p><strong>Temperature:</strong> ${data.current.temp_c} °C</p>
    <p><strong>Condition:</strong> ${data.current.condition.text}</p>
    <img src="${data.current.condition.icon}" alt="weather icon"/>

    <h3>📊 Details</h3>
    <p><strong>Feels Like:</strong> ${data.current.feelslike_c} °C</p>
    <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.current.wind_kph} kph</p>
    <p><strong>Wind Direction:</strong> ${data.current.wind_dir}</p>
    <p><strong>Pressure:</strong> ${data.current.pressure_mb} mb</p>
    <p><strong>UV Index:</strong> ${data.current.uv}</p>
    <p><strong>Cloud:</strong> ${data.current.cloud}%</p>

    <h3>🧾 Full API Response</h3>
    <pre>${JSON.stringify(data, null, 2)}</pre>
  `;
}
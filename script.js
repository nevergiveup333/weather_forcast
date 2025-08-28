const apiKey = "2a3174d3d9351fef4e64629ee8de0c3a"; // Get it from openweathermap.org

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      document.getElementById("weatherResult").innerHTML = `<p>City not found!</p>`;
      return;
    }

    document.getElementById("weatherResult").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
    `;

    // Clothing and mood recommendation logic
    let temp = data.main.temp;
    let weather = data.weather[0].main.toLowerCase();
    let recommendation = "";
    let mood = "";

    if (temp <= 10) {
      recommendation = "Wear a warm coat, scarf, and gloves.";
      mood = "Perfect for a cozy day indoors or a hot drink outside!";
    } else if (temp > 10 && temp <= 20) {
      recommendation = "A light jacket or sweater is recommended.";
      mood = "Great weather for a walk or light outdoor activities.";
    } else if (temp > 20 && temp <= 28) {
      recommendation = "Comfortable clothes like t-shirts and jeans are ideal.";
      mood = "Enjoy the pleasant weather!";
    } else {
      recommendation = "Wear shorts, a t-shirt, and stay hydrated.";
      mood = "It's hot! Perfect for ice cream and fun outside.";
    }

    if (weather.includes("rain")) {
      recommendation += " Don't forget an umbrella or raincoat.";
      mood = "A rainy day is perfect for reading or watching movies.";
    } else if (weather.includes("snow")) {
      recommendation += " Wear boots and a thick jacket.";
      mood = "Snowy days are magical! Enjoy the view.";
    } else if (weather.includes("clear")) {
      mood += " The sun is shining!";
    } else if (weather.includes("cloud")) {
      mood += " A calm, cloudy day.";
    }

    document.getElementById("recommendation").innerHTML = `
      <h3>👕 Clothing Recommendation</h3>
      <p>${recommendation}</p>
      <h3>😊 Mood Recommendation</h3>
      <p>${mood}</p>
    `;
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

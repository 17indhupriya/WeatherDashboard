const apiKey = "af08b615a02f56f42029d0519eaeb317"; // Your API key
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
});

async function fetchWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();

        if (data.cod === 200) {
            displayWeather(data);
            saveCity(city);
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error(error);
    }
}

function displayWeather(data) {
    const card = document.createElement('div');
    card.className = 'weather-card';

    card.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡️ ${data.main.temp}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌥️ ${data.weather[0].description}</p>
        <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
    `;

    weatherDisplay.prepend(card);
}

// Optional: Save favorite cities in localStorage
function saveCity(city) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favorites.includes(city)) {
        favorites.push(city);
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
}

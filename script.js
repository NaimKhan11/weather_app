const apiKey = "060522195a227b1372623d5015fc4d8c";

// Show Date & Time
function updateDateTime() {
    const now = new Date();
    document.getElementById("dateTime").innerText =
        now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Show Current Weather
function showCurrent(data) {
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText =
        data.main.temp + "°C";
    document.getElementById("description").innerText =
        "Condition: " + data.weather[0].description;
    document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText =
        "Wind: " + data.wind.speed + " m/s";
}

// Yesterday Weather
function loadYesterday(lat, lon) {
    const yesterday = Math.floor(Date.now() / 1000) - 86400;

    fetch(
        `https://api.openweathermap.org/data/2.5/onecall/timemachine?lat=${lat}&lon=${lon}&dt=${yesterday}&units=metric&appid=${apiKey}`
    )
        .then(res => res.json())
        .then(data => {
            document.getElementById("yesterdayTemp").innerText =
                "Temperature: " + data.current.temp + "°C";
            document.getElementById("yesterdayWeather").innerText =
                "Condition: " + data.current.weather[0].description;
        });
}

// 3-day forecast
function loadForecast(lat, lon) {
    fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    )
        .then(res => res.json())
        .then(data => {
            const forecastDiv = document.getElementById("forecast");
            forecastDiv.innerHTML = "";

            for (let i = 8; i <= 24; i += 8) {
                let day = data.list[i];
                let card = `
                    <div class="forecast-card">
                        <h4>${new Date(day.dt * 1000).toLocaleDateString()}</h4>
                        <p>${day.main.temp}°C</p>
                        <p>${day.weather[0].description}</p>
                    </div>
                `;
                forecastDiv.innerHTML += card;
            }
        });
}

function searchWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) return;

    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )
        .then(res => res.json())
        .then(data => {
            showCurrent(data);
            loadYesterday(data.coord.lat, data.coord.lon);
            loadForecast(data.coord.lat, data.coord.lon);
        });
}

// Default Weather (geo location)
function loadDefaultLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
            )
                .then(res => res.json())
                .then(data => {
                    showCurrent(data);
                    loadYesterday(lat, lon);
                    loadForecast(lat, lon);
                });
        });
    }
}

loadDefaultLocation();

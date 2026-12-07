
const API_KEY = "b1242cb393b940a581a52025260712";

// Available locations
const locations = {
    kolkata: "Kolkata",
    london: "London",
    newyork: "New York",
    switzerland: "Zurich"
};

// Get weather information
async function getWeather(cityName) {

    const city = cityName ||
        document.getElementById("cityInput").value.trim();

    const message = document.getElementById("message");

    if (!city) {
        message.innerText = "Please select or enter a city!";
        return;
    }

    const queryCity = locations[city.toLowerCase().replace(/\s+/g, "")] || city;

    try {
        message.innerText = "Loading weather...";

        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(queryCity)}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Weather not found!");
        }

        // Display city
        document.getElementById("cityName").innerText =
            data.location.name + ", " + data.location.country;

        // Display temperature
        document.getElementById("temperature").innerText =
            Math.round(data.current.temp_c) + "°C";

        // Weather description
        document.getElementById("description").innerText =
            data.current.condition.text;

        // Humidity
        document.getElementById("humidity").innerText =
            data.current.humidity + "%";

        // Wind speed (convert km/h to m/s to match UI)
        document.getElementById("wind").innerText =
            (data.current.wind_kph / 3.6).toFixed(1) + " m/s";

        // Weather icons
        const condition = data.current.condition.text.toLowerCase();

        let icon = "🌤️";

        if (condition.includes("clear") || condition.includes("sunny")) {
            icon = "☀️";
        } else if (condition.includes("thunder")) {
            icon = "⛈️";
        } else if (condition.includes("rain") || condition.includes("drizzle")) {
            icon = "🌧️";
        } else if (condition.includes("snow") || condition.includes("sleet") || condition.includes("blizzard")) {
            icon = "❄️";
        } else if (condition.includes("cloud") || condition.includes("overcast")) {
            icon = "☁️";
        } else if (
            condition.includes("mist") ||
            condition.includes("fog") ||
            condition.includes("haze")
        ) {
            icon = "🌫️";
        }

        document.getElementById("weatherIcon").innerText = icon;

        message.innerText = "";

    } catch (error) {
        message.innerText = error.message;
    }
}

// Search city when pressing Enter
document.getElementById("cityInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Load Kolkata weather when website opens
window.addEventListener("load", function () {
    getWeather("Kolkata");
});

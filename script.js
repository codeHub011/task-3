   const API_KEY = "13c0c094c2cb223287c22644b13cab4b"; // ← Replace with your key

        async function getWeather() {
            const city = document.getElementById('city').value.trim();
            const resultDiv = document.getElementById('weatherResult');

            if (!city) {
                resultDiv.innerHTML = "❗ Please enter a city name.";
                return;
            }

            try {
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
                );
                const data = await response.json();

                if (data.cod != 200) {
                    resultDiv.innerHTML = "❌ City not found or invalid API key!";
                    return;
                }

                const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

                resultDiv.innerHTML = `
                    🌍 <b>${data.name}, ${data.sys.country}</b><br>
                    🌡 Temperature: ${data.main.temp}°C<br>
                    🌥 Weather: ${data.weather[0].description}<br>
                    💨 Wind Speed: ${data.wind.speed} m/s<br>
                    <img src="${iconUrl}" alt="Weather icon">
                `;
            } catch (error) {
                resultDiv.innerHTML = "⚠ Unable to fetch weather data.";
                console.error(error);
            }
        }
    
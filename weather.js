const apiKey = "REPLACE_WITH_YOUR_OPENWEATHER_API_KEY";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric";

const searchBtn = document.querySelector('.search button');
const cityInput = document.querySelector('.search input');

const icon = document.querySelector('.left img');
const cityName = document.querySelector('.left h1');
const condition = document.querySelector('.left p');
const temperature = document.querySelector('.right h1');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');
const today = document.querySelector('.right p');

const date = new Date();
today.innerHTML = date.toDateString();

function getWeather(city) {
    fetch(apiURL + `&q=${city}&appid=${apiKey}`)
        .then(function (response) {
            if (response.status == 404) {
                cityName.innerHTML = "Invalid Input";
            }
            else {
                return response.json();
            }
        })
        .then(function (data) {

            console.log(data);

            cityName.innerHTML = data.name;
            condition.innerHTML = data.weather[0].main;
            temperature.innerHTML = Math.round(data.main.temp) + "°C";
            humidity.innerHTML = data.main.humidity + "%";
            wind.innerHTML = Math.round(data.wind.speed * 3.6) + " km/h";

            const weatherCondition = data.weather[0].main.toLowerCase();
            if (weatherCondition === "mist" || weatherCondition === "haze" || weatherCondition === "smoke" || weatherCondition === "dust" || weatherCondition === "fog" || weatherCondition === "sand" || weatherCondition === "ash" || weatherCondition === "squall") {
                icon.src = "images/mist.png";
            }
            else {
                icon.src = `images/${weatherCondition}.png`;
            }


        })
        .catch(function (error) {
            cityName.innerHTML = "Connection failed";
            console.log("ERROR: " + error);
        });
}

searchBtn.addEventListener('click', function () {
    if (cityInput.value == "") {
        cityName.innerHTML = "Invalid Input";
    }
    else {
        getWeather(cityInput.value);
    }

});



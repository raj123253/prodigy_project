const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");

const icon = document.getElementById("icon");

const loading = document.getElementById("loading");
const weatherInfo = document.getElementById("weatherInfo");
const error = document.getElementById("error");

const dateElement = document.getElementById("date");


/* Search City */

async function searchCity() {

    const city = cityInput.value.trim();

    if (city === "") {

        showError("Please enter a city name.");

        return;

    }

    try {

        showLoading();

        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse =
            await fetch(geoUrl);

        const geoData =
            await geoResponse.json();


        if (!geoData.results) {

            throw new Error(
                "City not found. Please try again."
            );

        }


        const place =
            geoData.results[0];


        getWeather(

            place.latitude,

            place.longitude,

            place.name,

            place.country

        );

    }

    catch (err) {

        showError(err.message);

    }

}


/* Get Weather */

async function getWeather(

    latitude,

    longitude,

    city,

    country

) {

    try {

        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;


        const response =
            await fetch(weatherUrl);


        const data =
            await response.json();


        displayWeather(

            data,

            city,

            country

        );

    }

    catch (err) {

        showError(
            "Unable to get weather data."
        );

    }

}


/* Display Weather */

function displayWeather(

    data,

    city,

    country

) {

    const current =
        data.current;


    cityName.textContent =
        `${city}, ${country}`;


    temperature.textContent =
        Math.round(
            current.temperature_2m
        );


    humidity.textContent =
        `${current.relative_humidity_2m}%`;


    wind.textContent =
        `${Math.round(
            current.wind_speed_10m
        )} km/h`;


    feelsLike.textContent =
        `${Math.round(
            current.apparent_temperature
        )}°C`;


    const weather =
        getWeatherCondition(
            current.weather_code
        );


    condition.textContent =
        weather.text;


    icon.textContent =
        weather.icon;


    const today =
        new Date();


    dateElement.textContent =
        today.toLocaleDateString(

            "en-US",

            {

                weekday:
                    "long",

                day:
                    "numeric",

                month:
                    "long",

                year:
                    "numeric"

            }

        );


    weatherInfo.style.display =
        "block";


    error.style.display =
        "none";


    loading.style.display =
        "none";

}


/* Weather Conditions */

function getWeatherCondition(code) {

    if (code === 0) {

        return {

            text:
                "Clear Sky",

            icon:
                "☀️"

        };

    }


    if (

        code === 1 ||

        code === 2

    ) {

        return {

            text:
                "Partly Cloudy",

            icon:
                "🌤️"

        };

    }


    if (code === 3) {

        return {

            text:
                "Cloudy",

            icon:
                "☁️"

        };

    }


    if (

        code >= 45 &&

        code <= 48

    ) {

        return {

            text:
                "Foggy",

            icon:
                "🌫️"

        };

    }


    if (

        code >= 51 &&

        code <= 67

    ) {

        return {

            text:
                "Rainy",

            icon:
                "🌧️"

        };

    }


    if (

        code >= 71 &&

        code <= 77

    ) {

        return {

            text:
                "Snow",

            icon:
                "❄️"

        };

    }


    if (

        code >= 80 &&

        code <= 82

    ) {

        return {

            text:
                "Rain Showers",

            icon:
                "🌦️"

        };

    }


    if (

        code >= 95

    ) {

        return {

            text:
                "Thunderstorm",

            icon:
                "⛈️"

        };

    }


    return {

        text:
            "Weather",

        icon:
            "🌍"

    };

}


/* Search Button */

searchBtn.addEventListener(

    "click",

    searchCity

);


/* Enter Key */

cityInput.addEventListener(

    "keydown",

    function(event) {

        if (

            event.key === "Enter"

        ) {

            searchCity();

        }

    }

);


/* Current Location */

locationBtn.addEventListener(

    "click",

    function() {

        if (

            navigator.geolocation

        ) {

            showLoading();


            navigator.geolocation.getCurrentPosition(

                function(position) {

                    const latitude =
                        position.coords.latitude;


                    const longitude =
                        position.coords.longitude;


                    getWeather(

                        latitude,

                        longitude,

                        "Your Location",

                        ""

                    );

                },


                function() {

                    showError(

                        "Location permission denied."

                    );

                }

            );

        }

        else {

            showError(

                "Your browser does not support location."

            );

        }

    }

);


/* Loading Function */

function showLoading() {

    loading.style.display =
        "block";


    weatherInfo.style.display =
        "none";


    error.style.display =
        "none";

}


/* Error Function */

function showError(message) {

    loading.style.display =
        "none";


    weatherInfo.style.display =
        "none";


    error.style.display =
        "block";


    error.textContent =
        message;

}
import createElement from './elements.js';
createElement();
const button = document.getElementById('searchBtn');

const getInfo = () => {
    const country = document.getElementById('search').value;
    const url =
        'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/' +
        country +
        '?unitGroup=metric';

    return url;
};

const getWether = async () => {
    try {
        const response = await fetch(getInfo());
        const weatherInfo = await response.json();
        return weatherInfo;
    } catch (err) {
        console.log(err);
    }
};

async function displayWether() {
    const weatherInfo = await getWether();

    const getTodayWeather = () => {
        const address = weatherInfo.address;
        const curretnTemp = weatherInfo.currentConditions.temp;
        const condidions = weatherInfo.currentConditions.conditions;
        const feelsLike = weatherInfo.currentConditions.feelslike;

        return { address, curretnTemp, condidions, feelsLike };
    };

    const getForecast = () => {
        const forecast = weatherInfo.days.slice(0, 3);

        return forecast;
    };

    const displayForecast = () => {
        const forecast = getForecast();

        forecast.forEach((el) => {
            const date = el.datetime;
            const condidions = el.conditions;
            const tempMin = el.tempmin;
            const tempMax = el.tempmax;

        });
    };

    displayForecast();
}

button.addEventListener('click', displayWether);

import createElement from "./elements.js"
createElement()
const button = document.getElementById("searchBtn")

const getInfo = () => {
  const country = document.getElementById("search").value
  const url =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
    country +
    "?unitGroup=metric"

  return url
}

const getWeather = async () => {
  try {
    const response = await fetch(getInfo())
    const weatherInfo = await response.json()
    return weatherInfo
  } catch (err) {
    console.log(err)
  }
}

async function displayWeather() {
  const weatherInfo = await getWeather()

  class Forecast {
    constructor(date, condidions, minTemp, maxTemp) {
      this.date = date
      this.condidions = condidions
      this.minTemp = minTemp
      this.maxTemp = maxTemp
    }
  }

  class Today {
    constructor(address, current, conditions, feelslike) {
      this.address = address
      this.current = current
      this.conditions = conditions
      this.feelslike = feelslike
    }
  }

  const getTodayWeather = () => {
    const address = weatherInfo.address
    const curretnTemp = weatherInfo.currentConditions.temp
    const conditions = weatherInfo.currentConditions.conditions
    const feelsLike = weatherInfo.currentConditions.feelslike

    const todayWeather = new Today(address, curretnTemp, conditions, feelsLike)
    return todayWeather
  }

  const getForecast = () => {
    const forecast = weatherInfo.days.slice(0, 3)
    let weatherForecast = []

    forecast.forEach((el) => {
      const date = el.datetime
      const condidions = el.conditions
      const tempMin = el.tempmin
      const tempMax = el.tempmax

      const element = new Forecast(date, condidions, tempMin, tempMax)
      weatherForecast.push(element);
    })
    return weatherForecast;
  }

  function getForecastEl() {
    const today = getTodayWeather()
    const forecast = getForecast()
  }

  getForecastEl()
}

button.addEventListener("click", displayWeather)

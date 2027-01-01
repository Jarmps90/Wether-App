import "./style.css"
import { createElements } from "./elements.js"
import { createSearch } from "./elements.js"
createSearch()

const button = document.getElementById("searchBtn")
const container = document.getElementById("container")

class Forecast {
  constructor(date, conditions, minTemp, maxTemp) {
    this.date = date
    this.conditions = conditions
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
    console.log(weatherInfo)
    return weatherInfo
  } catch (err) {
    console.log(err)
  }
}

const getDate = () => {
  const newDate = new Date()
  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
  }

  return newDate.toLocaleDateString("en-US", options)
}

async function displayWeather() {
  const weatherInfo = await getWeather()
  const weatherEl = document.getElementById("weather-el")
  const newDate = getDate()

  if (weatherEl) {
    weatherEl.innerHTML = ""
    createElements()
  }

  const getTodayWeather = () => {
    const address = weatherInfo.address
    const curretnTemp = weatherInfo.currentConditions.temp
    const conditions = weatherInfo.currentConditions.icon
    const feelsLike = weatherInfo.currentConditions.feelslike

    const todayWeather = new Today(address, curretnTemp, conditions, feelsLike)
    return todayWeather
  }

  const getForecast = () => {
    const forecast = weatherInfo.days.slice(0, 3)
    let weatherForecast = []

    forecast.forEach((el) => {
      const date = el.datetime
      const conditions = el.icon
      const tempMin = el.tempmin
      const tempMax = el.tempmax

      const element = new Forecast(date, conditions, tempMin, tempMax)
      weatherForecast.push(element)
    })
    return weatherForecast
  }

  function getForecastEl() {
    const container = document.getElementById("container")
    const eldiv = document.getElementById("weather-el")

    const dpToday = () => {
      const today = getTodayWeather()
      const dateEl = document.createElement("h2")
      const currnetWeather = document.createElement("div")
      const address = document.createElement("h2")
      const curretnTemp = document.createElement("p")
      const conditions = document.createElement("img")
      const feelslike = document.createElement("p")

      dateEl.textContent = newDate 
      currnetWeather.id = "today-weather"
      address.textContent = today.address
      curretnTemp.textContent = today.current + "℃"
      import(`./assets/2nd Set - Color/${today.conditions}.svg`).then((el) => {
	conditions.src = el.default
      })
      feelslike.textContent = `Feels like ${today.feelslike} + ℃`

      currnetWeather.appendChild(address)
      currnetWeather.appendChild(curretnTemp)
      currnetWeather.appendChild(conditions)
      currnetWeather.appendChild(feelslike)
      eldiv.appendChild(dateEl)
      eldiv.appendChild(currnetWeather)
      container.appendChild(eldiv)
    }

    const createForcast = () => {
      const forecast = getForecast()

      forecast.forEach((el) => {
        const date = el.date
        const conditions = el.conditions
        const minTemp = el.minTemp
        const maxTemp = el.maxTemp

        dpForecast(date, conditions, minTemp, maxTemp)
      })
    }

    dpToday()
    createForcast()
  }

  function dpForecast(date, conditions, tempMin, tempMax) {
    const forecastEl = document.getElementById("weather-forecast")
    const eldiv = document.getElementById("weather-el")
    const forecastDiv = document.createElement("div")
    const dateEl = document.createElement("p")
    const conditionsEl = document.createElement("img")
    const tempMinEl = document.createElement("p")
    const tempMaxEl = document.createElement("p")
    const weatherDate = new Date(date)

    const options = {
      weekday: "short",
      month: "short",
      day: "numeric",
    }

    forecastDiv.classList.add(date)
    dateEl.textContent = weatherDate.toLocaleDateString("en-US", options)
    import(`./assets/2nd Set - Color/${conditions}.svg`).then((el) => {
      conditionsEl.src = el.default 
    })
    tempMinEl.textContent = tempMin
    tempMaxEl.textContent = tempMax

    forecastDiv.append(dateEl, conditionsEl, tempMinEl, tempMaxEl)
    forecastEl.appendChild(forecastDiv)
    eldiv.appendChild(forecastEl)
    container.appendChild(eldiv)
  }

  getForecastEl()
}

button.addEventListener("click", displayWeather)

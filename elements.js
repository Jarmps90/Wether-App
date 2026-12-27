export function createSearch() {
  const container = document.getElementById("container")
  const input = document.createElement("input")
  const label = document.createElement("label")
  const button = document.createElement("button")
  const div = document.createElement("div")

  label.htmlFor = "search"
  label.textContent = "Enter city"
  input.type = "search"
  input.id = "search"
  button.id = "searchBtn"
  button.textContent = "Search"
  div.id = "weather-el"
  container.appendChild(label)
  container.appendChild(input)
  container.appendChild(button)
  container.appendChild(div)
}

export function createElements() {
  const div = document.getElementById("weather-el")
  const forecast = document.createElement("div")

  forecast.id = "weather-forecast"
  div.appendChild(forecast)
}

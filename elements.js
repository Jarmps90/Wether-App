

export default function createElements() {
  const container = document.getElementById("container");
  const input = document.createElement("input");
  const label = document.createElement("label");
  const button = document.createElement("button");
  const div = document.createElement("div");



  label.htmlFor = "search";
  label.textContent = "Enter city";
  input.type = "search";
  input.id = "search";
  button.id = "searchBtn";
  button.textContent = "Search";
  div.id = "weather-el";
  div.textContent = "Whether data comes here";
  container.appendChild(label);
  container.appendChild(input);
  container.appendChild(button);
  container.appendChild(div);
}

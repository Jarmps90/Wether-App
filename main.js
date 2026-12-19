import createElement from "./elements.js";
createElement()
const button = document.getElementById("searchBtn");

const getInfo = () => {
  const country = document.getElementById("search").value;
  const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + country + "?unitGroup=metric"
  
  return url;
}

const getWether = async () => {
  try{
    const response = await fetch(getInfo())
    const weatherInfo = await response.json();
    return weatherInfo;

  }catch(err) {
    console.log(err)
  }
}

async function displayWether() {
  const weatherInfo = await getWether(); 
  const address = weatherInfo.address;
  const curretnTemp = weatherInfo.currentConditions.temp;

  console.log(weatherInfo);
  console.log(curretnTemp);
}

button.addEventListener("click", displayWether);




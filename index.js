
const WeatherForm = document.querySelector(".Weather");
const City = document.querySelector(".CityName");
const Card = document.querySelector(".card");

const ApiKey = new Headers();
ApiKey.append("key", /*API KEY*/);

/* 
NOTE:
Create an account on weatherapi.com and get your free API key.
After getting the API key, replace it with the comment on line 7. 
*/

const ServiceReq = {
  headers: ApiKey
};


WeatherForm.addEventListener("submit", async event => {
  event.preventDefault();

  const CityName = City.value;
  if (CityName) {
    try {
      const WeatherData = await getWeatherInfo(CityName);
      displayInfo(WeatherData);
    }
    catch (error) {
      console.error(error);
      displayError(error);
    }
  }
  else {
    displayError("Please enter a City Name!");
  }
});

async function getWeatherInfo(City) {
  const url = `https://api.weatherapi.com/v1/current.json?q=${City}`;

  const data = await fetch(url, ServiceReq);

  console.log(data);

  if (!data.ok) {
    throw new Error("Weather Data Unavailable!");
  }

  return await data.json();

}

function displayInfo(Data) {
  console.log(Data);
  const { location: { name },
    current: { temp_c,
      condition: { text, icon }
    }
  } = Data

  Card.textContent = "";
  Card.style.display = "flex";

  const City_name = document.createElement("h1");
  const Celcius = document.createElement("p");
  const Icon = document.createElement("img");
  const DescText = document.createElement("p");

  City_name.textContent = name;
  Celcius.textContent = `${temp_c}°C`;
  Icon.src = icon;
  DescText.textContent = text;

  Celcius.classList.add("deg");
  City_name.classList.add("h1");
  Icon.classList.add("img");
  DescText.classList.add("iconDesc");

  Card.appendChild(City_name);
  Card.appendChild(Icon);
  Card.appendChild(DescText);
  Card.appendChild(Celcius);

}

function displayError(Msg) {

  const errMsg = document.createElement("p");
  errMsg.textContent = Msg;
  errMsg.classList.add("Err");

  Card.textContent = "";
  Card.style.display = "flex";
  Card.appendChild(errMsg);
}


const weatherForm = document.querySelector('.weather-form');
const weatherDisplay = document.querySelector('.weather-display');
const cityInput = document.querySelector('.city-input');
const apiKey = '7648ddf64fbe0ad7740ece15c324f60d';

weatherForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const city = cityInput.value;
  weatherDisplay.innerHTML = '';

  if (!city) {
    displayError('Please enter a city name.');
    return;
  }

  try {
    const weatherData = await getWeatherData(city);
    displayData(weatherData);
  } catch (error) {
    displayError('Failed to fetch weather data. Please try again.');
  }
});

async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch weather data: ${response.statusText}`);
  }
  return await response.json();
};

function displayData(data) {
  const {
    name: cityName,
    main: {
      temp,
      humidity,
    },
    weather: [{
      description,
      icon,
    }]
  } = data;
  const cityNameElement = document.createElement('h3');
  cityNameElement.textContent = cityName;
  cityNameElement.classList.add('city-name');
  weatherDisplay.appendChild(cityNameElement);

  const tempElement = document.createElement('p');
  const fahrenheit = (temp - 273.15) * 9/5 + 32;
  tempElement.textContent = `Temperature: ${fahrenheit.toFixed(2)}°F`;
  weatherDisplay.appendChild(tempElement);

  const humidityElement = document.createElement('p');
  humidityElement.textContent = `Humidity: ${humidity}%`;
  weatherDisplay.appendChild(humidityElement);

  const descriptionElement = document.createElement('p');
  descriptionElement.textContent = `Description: ${description}`;
  weatherDisplay.appendChild(descriptionElement);

  const iconElement = document.createElement('img');
  iconElement.alt = `${description} icon`;
  iconElement.src = `https://openweathermap.org/img/wn/${icon}.png`;
  weatherDisplay.appendChild(iconElement);
};

function displayError(message) {
  const errorElement = document.createElement('p');
  errorElement.textContent = message;
  weatherDisplay.appendChild(errorElement);
};

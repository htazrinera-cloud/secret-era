// Function to get user's current coordinates
function getCurrentCoordinates() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, handleError);
    } else {
        console.log("Geolocation is not supported by this browser.");
    }
}

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    displayCoordinates(lat, lon);
    fetchWeather(lat, lon);
}

function handleError(error) {
    console.warn("ERROR(" + error.code + "): " + error.message);
}

function displayCoordinates(lat, lon) {
    const coordinatesDisplay = document.getElementById('coordinates');
    coordinatesDisplay.innerHTML = `Latitude: ${lat}, Longitude: ${lon}`;
}

function fetchWeather(lat, lon) {
    // Example API call
    const weatherAPI = `https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=${lat},${lon}`;
    fetch(weatherAPI)
        .then(response => response.json())
        .then(data => {
            // Display weather data here
            console.log(data);
        })
        .catch(error => console.error('Error fetching weather data:', error));
}

// Add event listener to the 'Use My Location' button
const useMyLocationBtn = document.getElementById('useMyLocation');
useMyLocationBtn.addEventListener('click', getCurrentCoordinates);

// HTML Elements to display
// <button id='useMyLocation'>Use My Location</button>
// <div id='coordinates'></div>
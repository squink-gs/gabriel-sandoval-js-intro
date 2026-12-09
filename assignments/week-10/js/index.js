console.log("Weather script loaded.") // used this to bebug the script not loading in properly

// Custom functions to convert 24-hr format to 12-hr format for user friendliness:
function convertTime(currHour, currMins) {
    let hour = currHour;
    let meridiem = "AM"
    const minutes = String(currMins).padStart(2, "0"); // formats minutes to have two digits ex: '0' -> '00'

    if (currHour >= 12) {
        meridiem = "PM";
        hour = currHour - 12;
    } else if (currHour === 0) {
        hour = 12;
    }
    return hour + ":" + minutes + " " + meridiem;
}

// Fetching weather data upon request:
const weatherButton = document.getElementById("weather-button")
weatherButton.addEventListener("click", () => {
    // GET request for the weather in Berkeley that runs only when the button gets clicked
    fetch('https://api.open-meteo.com/v1/forecast?latitude=37.8716&longitude=-122.2728&current=temperature_2m&timezone=auto&forecast_days=1&wind_speed_unit=ms&temperature_unit=fahrenheit')
        .then(response => {
            if(!response.ok) {
                throw new Error('Request failed');
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            
            const temp = data.current.temperature_2m;
            const units  = data.current_units.temperature_2m;
            const time24 = data.current.time.split("T")[1];
            const currHour = time24.split(':')[0];
            const currMins = time24.split(':')[1];

            const time12 = convertTime(currHour, currMins);

            console.log(time12);

            const result = document.getElementById("weather-result")
            result.textContent = `Berkeley's current temperature is ${temp}${units} as of ${time12}`;
        })
        .catch(error => {
            console.log('An error occured:', error);
        })
});






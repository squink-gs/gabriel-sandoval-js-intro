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

            // Displaying the retrieved data:
            const result = document.getElementById("weather-result")
            result.innerHTML = `Berkeley's current temperature is <strong>${temp}${units}</strong> as of <strong>${time12}</strong>`;
        })
        .catch(error => {
            console.log('An error occured:', error);
        })
});

const airQualButton = document.getElementById("air-quality-button")
airQualButton.addEventListener("click", () => {
    // GET request for the air quality in Berkeley that runs only when the button gets clicked
    fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=37.8716&longitude=-122.2728&current=pm10,pm2_5&timezone=auto')
        .then(response => {
            if(!response.ok) {
                throw new Error('Request failed');
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            const pm10_level = data.current.pm10;
            const pm2_5_levels = data.current.pm2_5;
            const pm10_units = data.current_units.pm10;
            const pm2_5_units = data.current_units.pm2_5;
            const time24 = data.current.time.split("T")[1];
            const currHour = time24.split(':')[0];
            const currMins = time24.split(':')[1];
            const time12 = convertTime(currHour, currMins);

            // Displaying the retrieved data: 
            const result = document.getElementById("weather-result")
            result.innerHTML = `Berkeley's current Air Quality as of ${time12}: \n <strong>PM10 Levels:</strong> ${pm10_level} ${pm10_units} \n <strong>PM2.5 Levels:</strong> ${pm2_5_levels} ${pm2_5_units}`;
        })
        .catch(error => {
            console.log('An error occured:', error);
        })
});






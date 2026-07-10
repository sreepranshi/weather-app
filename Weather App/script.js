const apiKey = "367d7a1cb02b4fbeabe180207260207";

async function getWeather(){

    const city = document.getElementById("city").value.trim();

    if(city===""){
        alert("Please enter a city");
        return;
    }

    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weather").innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>

            <img src="https:${data.current.condition.icon}">

            <h3>${data.current.temp_c} °C</h3>

            <p>${data.current.condition.text}</p>

            <div class="info">

                <div class="box">
                    <h4>Humidity</h4>
                    <p>${data.current.humidity}%</p>
                </div>

                <div class="box">
                    <h4>Wind</h4>
                    <p>${data.current.wind_kph} km/h</p>
                </div>

                <div class="box">
                    <h4>Feels Like</h4>
                    <p>${data.current.feelslike_c} °C</p>
                </div>

                <div class="box">
                    <h4>Local Time</h4>
                    <p>${data.location.localtime}</p>
                </div>

            </div>
        `;

    }
    catch(error){

        document.getElementById("weather").innerHTML =
        `<h3>City not found!</h3>`;
    }
}
async function getWeather(){

const city = document.getElementById("city").value;

if(city === ""){
alert("Enter City Name");
return;
}

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ca018df54353f065aaed7d802825b8be`;

try{

const res = await fetch(url);
const data = await res.json();

if(data.cod !== 200){
alert("City not found");
return;
}

cityName.innerText = data.name;
temp.innerText = Math.round(data.main.temp) + "°C";
desc.innerText = data.weather[0].main;

maxTemp.innerText = Math.round(data.main.temp_max);
minTemp.innerText = Math.round(data.main.temp_min);

humidity.innerText = data.main.humidity;
wind.innerText = data.wind.speed;

const condition = data.weather[0].main.toLowerCase();
let icon="";

if(condition.includes("cloud")){
icon='<i class="fa-solid fa-cloud"></i>';
}
else if(condition.includes("rain")){
icon='<i class="fa-solid fa-cloud-rain"></i>';
}
else if(condition.includes("clear")){
icon='<i class="fa-solid fa-sun"></i>';
}
else if(condition.includes("snow")){
icon='<i class="fa-solid fa-snowflake"></i>';
}
else{
icon='<i class="fa-solid fa-cloud-sun"></i>';
}

weatherIcon.innerHTML = icon;

}catch{
alert("Error fetching data");
}

}
const APIKey = "32fcc9ff2eae1c74f863f8b0428e7229";
const APIurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");

async function checkWeather(city) {
    const response = await fetch(APIurl + city+ `&appid=${APIKey}`);
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=(data.main.temp)+`°C`;
    document.querySelector(".humidity").innerHTML=data.main.humidity+`%`;
    document.querySelector(".wind").innerHTML=data.wind.speed+` Km/h`;
}

searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);

})



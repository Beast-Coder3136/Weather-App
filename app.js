const ApiKey = "9ef473d965027cbe3d5a8429b69c0c6b"

let city = document.querySelector("#city");
let search = document.querySelector(".search");
let default_url = "https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=9ef473d965027cbe3d5a8429b69c0c6b&units=metric"
let left = document.querySelector(".left");

 setWeatherData();
 updatetTime();
 setInterval(updatetTime,1000);


async function getWeatherData(url) {

try{
    let res = await axios.get(url);
    console.log(res);
    let data = res.data;
    return data;
}
catch{
    let image = document.querySelector(".image");
    image.setAttribute("src","assets/message/not-found.png")
    console.log("sorry error")
}
    
}

async function makeWeatherData(url){
    let data = await getWeatherData(url);
    let main = data.main;
    let info = {};
for (let key in main) {
  if (main.hasOwnProperty(key)) {
    console.log(`${key}: ${main[key]}`);
    info[key] = main[key];
  }
}
info.wind = data.wind.speed;
info.Sun = data.sys.sunrise; 
info.Visibility = data.visibility;
info.name = data["name"];
info.weather_id = data.weather[0].id
console.log(info.weather_id)
console.log(info);
return info 
}


async function setWeatherData(url = default_url){
    console.log("default function")
   let info = await makeWeatherData(url);
   console.log(info);
    document.querySelector(".temp").innerText = `${Math.floor(info["temp"])}℃`
    document.querySelector(".temp_max").innerHTML = `${Math.round(info["temp_max"])}℃`
    document.querySelector(".temp_min").innerHTML = `${Math.round(info["temp_min"])}℃`
    document.querySelector(".feels-like").innerHTML = `Feels like ${info["feels_like"]}℃`
    document.querySelector(".humidity").innerHTML = info["humidity"]+"%"
    document.querySelector(".Visibility").innerHTML = info["Visibility"]+"km"
    document.querySelector(".wind").innerHTML = info["wind"]+"km/h"
    document.querySelector(".pressure").innerHTML = info["pressure"]+"hPa"
    document.querySelector(".location p").childNodes[1].nodeValue = info["name"];
    setIcon(info.weather_id);
    setVideo(info.weather_id);
}

function setIcon(id){
    let image = document.querySelector(".image");
    if(200<=id && id<= 232){
        image.setAttribute("src","assets/weather/thunderstorm.svg");
    }
    else if(300<=id && id<= 321){
        image.setAttribute("src","assets/weather/drizzle.svg");
    }
    else if(500<=id && id<= 531){
        image.setAttribute("src","assets/weather/rain.svg");
    }
    else if(600<=id && id<= 622){
        image.setAttribute("src","assets/weather/snow.svg");
    }
    else if(700<=id && id<= 781){
        image.setAttribute("src","assets/weather/atmosphere.svg");
    }
    else if (id == 800){
        image.setAttribute("src","assets/weather/clear.svg");
    }
    else if (801<= id && id<=804 ){
        image.setAttribute("src","assets/weather/clouds.svg");
    }
    else {
        image.setAttribute("src","assets/message/not-found.png");
    }

  return 0 ;
}

function setVideo(id){
    let video = document.querySelector(".weather-loop");

    if(200<=id && id<= 232){
        video.setAttribute("src","assets/Images/thunderstorm.png");
    }
    else if(300<=id && id<= 321){
        video.setAttribute("src","assets/Images/drizzle.jpg");
    }
    else if(500<=id && id<= 531){
        video.setAttribute("src","assets/Images/rainy.png");
    }
    else if(600<=id && id<= 622){
        video.setAttribute("src","assets/Images/snowy.png");
    }
    else if(700<=id && id<= 781){
        video.setAttribute("src","assets/Images/atmosphere.png");
    }
    else if (id == 800){
        video.setAttribute("src","assets/Images/clear_sky.png");
    }
    else if (801<= id && id<=804 ){
        video.setAttribute("src","assets/Images/Cloudy.png");
    }
    else {
        image.setAttribute("src","assets/message/not-found.png");
    }

  return 0 ;
}

function updatetTime (){
    let day_date = document.querySelector(".date-time");
    let tim = document.querySelector(".time")
          const now = new Date();

      const options = {
        weekday: 'long',   // e.g., Thursday
        year: 'numeric',
        month: 'long',     // e.g., July
        day: 'numeric'
      };

      const date = now.toLocaleDateString(undefined, options);
      const time = now.toLocaleTimeString();
      day_date.innerHTML = date

      tim.innerHTML = time.slice(0,4)+" "+time.slice(8,11);

}


// city.addEventListener("click",(ele)=>{
//      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=9ef473d965027cbe3d5a8429b69c0c6b&units=metric`
//     let icon = ele.target;
//      if(icon.nodeName == "I"){
        
//          setWeatherData(url)
//      }
// 



city.addEventListener("keydown",(ele)=>{
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=9ef473d965027cbe3d5a8429b69c0c6b&units=metric`
      if(ele.code =="Enter"){
        setWeatherData(url)
        city.value = "";
        
      }
})

search.addEventListener("click", ()=>{
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=9ef473d965027cbe3d5a8429b69c0c6b&units=metric`
     setWeatherData(url)
     city.value = "";
})




const apiURL="https://api.openweathermap.org/data/2.5/weather?&units=metric&q="
const apiKey="34751dd9530a4cb6fd7953a79c29c69a";
const searchBox=document.querySelector(".search input");
const searchButton=document.querySelector(".search button");


async function checkWheather(city) {
    const response=await fetch(apiURL +city+ `&appid=${apiKey}`) ;
    // display error msg for invalid city
    if(response.status ==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".wheather").style.display="none";
    }
    else{
        document.querySelector(".error").style.display="none";  // none means "display : none" in css
        document.querySelector(".wheather").style.display="block";   // block means "display : block "  in css

        var data=await response.json();
        console.log(data); // to se the api response in console

        document.querySelector(".city").innerHTML =data.name;
        document.querySelector(".temp").innerHTML =Math.round(data.main.temp) + "°c";
        document.querySelector(".humidity").innerHTML =data.main.humidity+"%";
        document.querySelector(".wind").innerHTML =data.wind.speed +"km/hr";

    // changing the wheather icon dynamically 
        const img= document.querySelector(".wheatherIcon");
        if(data.weather[0].main==="Clouds"){
            img.src = "./images/clouds.png";
        }
        else if(data.weather[0].main==="Rain"){
            img.src = "./images/rain.png";
        }
        else if(data.weather[0].main==="Clear"){
            img.src = "./images/clear.png";
        }
        else if(data.weather[0].main==="Snow"){
            img.src = "./images/snow.png";
        }

    }


}


searchButton.addEventListener("click",()=>{
    checkWheather(searchBox.value.trim());
})
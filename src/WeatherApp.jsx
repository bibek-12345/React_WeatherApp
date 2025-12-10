import { useState } from "react"
import "./WeatherApp.css"
import SearchBox from "./SearchBox.jsx"
import InfoBox from "./InfoBox.jsx"

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Toronto",
        feelsLike: -6.74,
        humidity: 96,
        temp: 0.26,
        tempMax: 0.79,
        tempMin: -0.45,
        weather: "snow"
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div className="weatherApp">
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}
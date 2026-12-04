export async function getWeather(city){
    try {
        const geoResponse=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`
)
if(!geoResponse.ok) throw new Error("geocoding error")
    const geoData=await geoResponse.json()
if(!geoData.results?.length){
    throw new Error("Ville introuvable")
}
const {latitude,longitude,name}=geoData.results[0]
const wetherResponse=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
)
if(!wetherResponse.ok) throw new Error("weather error")
    const weatherData=await wetherResponse.json()
    return {
        city:name,
        ...weatherData.current
    }
    } catch (error) {
        console.log(error)
        return null;
    }
}
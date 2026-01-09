export async function getWeather() {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const city = "New York";// You can change this to any city you like

    // Fetch weather data for NYC, using Metric units (Celsius) or Imperial (Fahrenheit)
    // Let's use Imperial for Fahrenheit
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=Imperial&appid=${apiKey}`,
        { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    

    return {
        temperature: Math.round(data.main.temp), // Round temperature for display
        description: data.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`,
        
    };
    
}

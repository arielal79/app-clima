interface ForecastItem {
    dt: number
    main: { temp_max: number; temp_min: number }
    weather: { description: string; icon: string }[]
  }
  
  interface ForecastCardProps {
    data: ForecastItem[]
  }
  
  function getDayName(timestamp: number): string {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString("es-AR", { weekday: "long" })
  }
  
  export default function ForecastCard({ data }: ForecastCardProps) {
    const dailyForecast = data.filter((_, index) => index % 8 === 0).slice(0, 5)
  
    return (
      <div className="w-full max-w-md">
        <h3 className="text-white text-xl font-bold mb-3">Pronóstico 5 días</h3>
        <div className="flex flex-col gap-2">
          {dailyForecast.map((item) => (
            <div
              key={item.dt}
              className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-3 text-white flex items-center justify-between"
            >
              <p className="capitalize w-28 font-medium">
                {getDayName(item.dt)}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt="icono"
                width={40}
                height={40}
              />
              <p className="capitalize text-sm opacity-80 flex-1 text-center">
                {item.weather[0].description}
              </p>
              <div className="text-right">
                <span className="font-bold">
                  {Math.round(item.main.temp_max)}°
                </span>
                <span className="opacity-60 ml-2">
                  {Math.round(item.main.temp_min)}°
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
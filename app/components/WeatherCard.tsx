interface WeatherData {
  name: string
  sys: { country: string }
  main: {
    temp: number
    feels_like: number
    humidity: number
  }
  weather: { description: string; icon: string }[]
  wind: { speed: number }
}

interface WeatherCardProps {
  data: WeatherData
  isFavorite: boolean
  onToggleFavorite: () => void
}

export default function WeatherCard({
  data,
  isFavorite,
  onToggleFavorite
}: WeatherCardProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-white w-full max-w-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">
            {data.name}, {data.sys.country}
          </h2>
          <p className="text-lg capitalize mt-1">{data.weather[0].description}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            title={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            className="w-11 h-11 rounded-xl bg-white/15 border border-blue-100/30 hover:bg-white/30 transition text-2xl leading-none flex items-center justify-center"
          >
            {isFavorite ? "★" : "☆"}
          </button>
          <img src={iconUrl} alt="icono clima" width={80} height={80} />
        </div>
      </div>

      <div className="text-6xl font-bold my-4">{Math.round(data.main.temp)}°C</div>

      <div className="grid grid-cols-3 gap-4 mt-4 bg-white/10 rounded-xl p-4">
        <div className="text-center">
          <p className="text-sm opacity-75">Sensación</p>
          <p className="font-bold">{Math.round(data.main.feels_like)}°C</p>
        </div>
        <div className="text-center">
          <p className="text-sm opacity-75">Humedad</p>
          <p className="font-bold">{data.main.humidity}%</p>
        </div>
        <div className="text-center">
          <p className="text-sm opacity-75">Viento</p>
          <p className="font-bold">{data.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  )
}
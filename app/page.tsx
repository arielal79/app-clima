"use client"

import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import ForecastCard from "./components/ForecastCard"

const FAVORITES_STORAGE_KEY = "weather_favorites"

interface FavoriteCity {
  name: string
  country: string
}

export default function Home() {
  const [weatherData, setWeatherData] = useState<any>(null)
  const [forecastData, setForecastData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [favorites, setFavorites] = useState<FavoriteCity[]>([])

  useEffect(() => {
    const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!storedFavorites) return

    try {
      const parsedFavorites = JSON.parse(storedFavorites)
      if (Array.isArray(parsedFavorites)) {
        const migratedFavorites = parsedFavorites
          .map((item): FavoriteCity | null => {
            if (typeof item === "string") {
              const [name, country] = item.split(",").map((part) => part.trim())
              if (!name || !country) return null
              return { name, country }
            }

            if (
              item &&
              typeof item === "object" &&
              typeof item.name === "string" &&
              typeof item.country === "string"
            ) {
              return { name: item.name.trim(), country: item.country.trim() }
            }

            return null
          })
          .filter((item): item is FavoriteCity => Boolean(item))

        const uniqueSortedFavorites = Array.from(
          new Map(
            migratedFavorites.map((city) => [
              `${city.name.toLowerCase()}-${city.country.toLowerCase()}`,
              city
            ])
          ).values()
        ).sort((a, b) =>
          `${a.name}, ${a.country}`.localeCompare(`${b.name}, ${b.country}`, "es", {
            sensitivity: "base"
          })
        )

        setFavorites(uniqueSortedFavorites)
      }
    } catch {
      setFavorites([])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const handleSearch = async (city: string) => {
    setLoading(true)
    setError("")
    setWeatherData(null)
    setForecastData(null)

    const [weatherRes, forecastRes] = await Promise.all([
      fetch(`/api/clima?city=${encodeURIComponent(city)}`),
      fetch(`/api/forecast?city=${encodeURIComponent(city)}`)
    ])

    const weather = await weatherRes.json()
    const forecast = await forecastRes.json()

    if (!weatherRes.ok) {
      setError("Ciudad no encontrada. Intentá con otro nombre.")
    } else {
      setWeatherData(weather)
      setForecastData(forecast.list)
    }

    setLoading(false)
  }

  const currentCity: FavoriteCity | null = weatherData
    ? { name: weatherData.name, country: weatherData.sys.country }
    : null

  const isFavorite = currentCity
    ? favorites.some(
        (city) =>
          city.name.toLowerCase() === currentCity.name.toLowerCase() &&
          city.country.toLowerCase() === currentCity.country.toLowerCase()
      )
    : false

  const toggleFavorite = () => {
    if (!currentCity) return

    if (isFavorite) {
      setFavorites((prev) =>
        prev.filter(
          (city) =>
            !(
              city.name.toLowerCase() === currentCity.name.toLowerCase() &&
              city.country.toLowerCase() === currentCity.country.toLowerCase()
            )
        )
      )
      return
    }

    setFavorites((prev) =>
      [...prev, currentCity].sort((a, b) =>
        `${a.name}, ${a.country}`.localeCompare(`${b.name}, ${b.country}`, "es", {
          sensitivity: "base"
        })
      )
    )
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-6 pb-12">
      <h1 className="text-white text-4xl font-bold">App de Clima</h1>
      <SearchBar onSearch={handleSearch} />
      {favorites.length > 0 && (
        <section className="w-full max-w-md">
          <div className="flex items-center justify-between mb-2">
            <p className="text-blue-100 text-sm">Favoritas</p>
            <button
              type="button"
              onClick={() => setFavorites([])}
              className="text-xs px-3 py-1.5 rounded-lg bg-white/15 border border-blue-100/30 text-blue-50 hover:bg-white/30 transition"
            >
              Limpiar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {favorites.map((city) => (
              <button
                key={`${city.name}-${city.country}`}
                type="button"
                onClick={() => handleSearch(`${city.name}, ${city.country}`)}
                className="px-3 py-2 rounded-xl bg-white/20 backdrop-blur-md text-blue-50 border border-blue-100/30 hover:bg-white/30 transition text-sm"
              >
                {city.name}, {city.country}
              </button>
            ))}
          </div>
        </section>
      )}

      {loading && (
        <p className="text-white text-lg animate-pulse">Cargando...</p>
      )}

      {error && (
        <p className="text-red-300 text-lg">{error}</p>
      )}

      {weatherData && (
        <WeatherCard
          data={weatherData}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
      {forecastData && <ForecastCard data={forecastData} />}
    </main>
  )
}
"use client"

import { useState } from "react"

interface SearchBarProps {
  onSearch: (city: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim() === "") return
    onSearch(city.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Buscá una ciudad..."
        className="flex-1 px-4 py-3 rounded-xl text-gray-800 outline-none text-lg"
      />
      <button
        type="submit"
        className="bg-white text-blue-800 font-bold px-6 py-3 rounded-xl hover:bg-blue-100 transition"
      >
        Buscar
      </button>
    </form>
  )
}
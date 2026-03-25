import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city")

  if (!city) {
    return NextResponse.json(
      { error: "Ciudad requerida" },
      { status: 400 }
    )
  }

  const apiKey = process.env.OPENWEATHERMAP_API_KEY
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=es&cnt=40`

  const response = await fetch(url)

  if (!response.ok) {
    return NextResponse.json(
      { error: "Ciudad no encontrada" },
      { status: 404 }
    )
  }

  const data = await response.json()
  return NextResponse.json(data)
}

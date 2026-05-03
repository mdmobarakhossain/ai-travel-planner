import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6&addressdetails=1`,
      {
        headers: {
          "User-Agent": "AI-Travel-Planner/1.0",
        },
      }
    );
    const data = await res.json();

    const results = data.map((item: {
      display_name: string;
      lat: string;
      lon: string;
    }) => ({
      name: item.display_name,
      lat: item.lat,
      lon: item.lon,
    }));

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
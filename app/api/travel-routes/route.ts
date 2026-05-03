import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { from, to } = await req.json();

    const prompt = `
You are a travel expert. Give travel routes from "${from}" to "${to}" in JSON format only.
Return ONLY this JSON structure, no extra text:
{
  "bus": {
    "route": "step by step bus route",
    "duration": "estimated time",
    "cost": "estimated cost in INR",
    "tips": "useful tip"
  },
  "train": {
    "route": "step by step train route",
    "duration": "estimated time", 
    "cost": "estimated cost in INR",
    "tips": "useful tip"
  },
  "flight": {
    "route": "step by step flight route",
    "duration": "estimated time",
    "cost": "estimated cost in INR",
    "tips": "useful tip"
  }
}
`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
    });

    const text = completion.choices[0]?.message?.content || "{}";
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? jsonMatch[0] : "{}";
    const routes = JSON.parse(jsonText);

    return NextResponse.json({ routes });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to get routes" },
      { status: 500 }
    );
  }
}
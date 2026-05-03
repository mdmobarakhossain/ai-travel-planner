import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { destination, days, budget, travelers, interests } = await req.json();

    const prompt = `
Create a detailed travel itinerary for:
- Destination: ${destination}
- Number of Days: ${days}
- Budget: ₹${budget}
- Travelers: ${travelers}
- Interests: ${interests.join(", ")}

Please provide:
1. Day-wise detailed plan (Day 1, Day 2, etc.)
2. Places to visit with brief description
3. Best time to visit each place
4. Food recommendations
5. Estimated cost breakdown (Travel, Stay, Food, Activities)
6. Important travel tips

Format it nicely with emojis and clear sections.
    `;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
    });

    const text = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ itinerary: text });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to generate itinerary" },
      { status: 500 }
    );
  }
}
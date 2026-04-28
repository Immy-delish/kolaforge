import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { skills, hourlyRate, hoursPerWeek, market } = await req.json();

  if (!skills || !hourlyRate || !hoursPerWeek) {
    return NextResponse.json({ error: "Skills, hourly rate, and hours per week are required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured." }, { status: 500 });
  }

  const baseMonthly = Number(hourlyRate) * Number(hoursPerWeek) * 4;

  const prompt = `You are a freelance market analyst. Based on the following freelancer profile, provide realistic earnings insights and tips.

Skills: ${skills}
Stated Hourly Rate: $${hourlyRate}/hr
Hours per Week: ${hoursPerWeek}
Target Market: ${market}
Base Monthly Calculation: $${baseMonthly}

Return ONLY valid JSON with this exact structure:
{
  "monthlyLow": 2000,
  "monthlyHigh": 3500,
  "annualLow": 24000,
  "annualHigh": 42000,
  "insights": ["insight about market demand", "insight about rate competitiveness", "insight about skill value"],
  "tips": ["actionable tip 1", "actionable tip 2", "actionable tip 3"]
}

Base the monthly/annual ranges on realistic market conditions for the given skills and market. The base calculation is $${baseMonthly}/month but adjust for market realities (downtime, competition, demand).`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "AI request failed." }, { status: 500 });
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "{}";

  try {
    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({ error: "Failed to parse AI response." }, { status: 500 });
  }
}

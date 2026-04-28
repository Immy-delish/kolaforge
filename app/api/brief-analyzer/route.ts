import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { brief } = await req.json();

  if (!brief) {
    return NextResponse.json({ error: "Brief is required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured." }, { status: 500 });
  }

  const prompt = `You are a senior project manager and freelance consultant. Analyze the following project brief and return a structured JSON response.

Brief:
${brief}

Return ONLY valid JSON with this exact structure:
{
  "summary": "2-3 sentence project summary",
  "tasks": ["task 1", "task 2", "task 3", "...up to 8 tasks"],
  "timeline": "e.g. 2-4 weeks",
  "budgetRange": "e.g. $500 - $1,500 USD",
  "risks": ["risk 1", "risk 2", "risk 3"]
}`;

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

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { profile, jobPosting } = await req.json();

  if (!profile || !jobPosting) {
    return NextResponse.json({ error: "Profile and job posting are required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured." }, { status: 500 });
  }

  const prompt = `You are a career coach and talent analyst. Compare the freelancer's profile against the job posting and return a structured JSON response.

Freelancer Profile:
${profile}

Job Posting:
${jobPosting}

Return ONLY valid JSON with this exact structure:
{
  "matchScore": 75,
  "matchedSkills": ["skill 1", "skill 2"],
  "missingSkills": ["skill 1", "skill 2"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"]
}

matchScore should be an integer 0-100 representing how well the profile matches the job.`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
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

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { jobDescription, freelancerBio } = await req.json();

  if (!jobDescription) {
    return NextResponse.json({ error: "Job description is required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured." }, { status: 500 });
  }

  const systemPrompt = `You are an expert freelance proposal writer. Write compelling, professional proposals that win clients. Be concise, specific, and highlight value. Address the client's needs directly.`;

  const userPrompt = `Write a professional freelance proposal for the following job.

Job Description:
${jobDescription}

${freelancerBio ? `Freelancer Background:\n${freelancerBio}` : ""}

Write a proposal that:
- Opens with a strong hook addressing the client's core need
- Demonstrates understanding of the project
- Highlights relevant experience and approach
- Ends with a clear call to action
- Is 200-300 words, professional but conversational`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "AI request failed." }, { status: 500 });
  }

  const data = await response.json();
  const proposal = data.choices?.[0]?.message?.content ?? "";

  return NextResponse.json({ proposal });
}

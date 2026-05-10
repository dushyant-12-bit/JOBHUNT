import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function analyzeResume(resumeText: string) {
  const systemPrompt = `You are an expert career advisor and resume analyst. Analyze the given resume and provide actionable insights in JSON format.

Your response must be valid JSON with this exact structure:
{
  "score": <number 0-100>,
  "scoreBreakdown": {
    "experience": <number 1-10>,
    "skills": <number 1-10>,
    "format": <number 1-10>,
    "impact": <number 1-10>
  },
  "jobMatches": ["<5 specific job titles they should apply for>"],
  "powerBullets": ["<5 rewritten experience bullets that are impactful and metrics-driven>"],
  "redFlags": [
    {"issue": "<problem>", "fix": "<specific fix>"}
  ],
  "quickWins": ["<3 things they can fix in 5 minutes>"],
  "keywords": ["<10 ATS-friendly keywords for their field>"],
  "linkedInHeadlines": ["<3 catchy LinkedIn headline options>"]
}

Be specific, actionable, and encouraging. Focus on what will help them get hired faster.`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Analyze this resume:\n\n${resumeText}` },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  const content = completion.choices[0]?.message?.content || "{}";

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse AI response");
  }

  return JSON.parse(jsonMatch[0]);
}

export async function generateCoverLetter(resumeText: string, jobDescription: string) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are an expert cover letter writer. Write a compelling, personalized cover letter that:
- Is 3-4 paragraphs long
- Highlights relevant experience from the resume
- Shows enthusiasm for the specific role
- Uses professional but warm tone
- Avoids generic phrases like "I am writing to apply"
- Ends with a confident call to action`,
      },
      {
        role: "user",
        content: `Write a cover letter based on this resume:\n\n${resumeText}\n\nFor this job:\n\n${jobDescription}`,
      },
    ],
    temperature: 0.8,
    max_tokens: 1000,
  });

  return completion.choices[0]?.message?.content || "";
}

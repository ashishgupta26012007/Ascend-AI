import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY!,
  baseURL: "https://openrouter.ai/api/v1",
});

const MODEL = "google/gemini-2.5-flash-lite";

export async function generateAIResponse(
  prompt: string,
  responseFormat?: "json"
) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const completion = await client.chat.completions.create({
        model: MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are Ascend AI, a professional AI mentor for coding, careers, resumes, productivity and learning.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        response_format:
          responseFormat === "json"
            ? { type: "json_object" }
            : undefined,
      });

      const text = completion.choices[0]?.message?.content;

      if (!text) {
        throw new Error("Empty AI response");
      }

      return text.trim();
    } catch (error) {
      console.error(`AI Attempt ${attempt} failed`, error);

      if (attempt === 3) {
  throw new Error(
    "AI service is temporarily unavailable. Please try again later."
  );
}

      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }

throw new Error("Unknown AI error.");
}
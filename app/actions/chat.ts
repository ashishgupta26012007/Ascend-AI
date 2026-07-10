"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { gemini } from "@/lib/gemini";
import { generateAIResponse } from "@/lib/ai";

export async function sendMessage(message: string) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Please login.");
  }

  const prompt = `
You are Ascend AI.

You are a personal AI mentor.

Rules:
- Keep answers concise.
- Use bullet points whenever possible.
- Help with study planning, coding, resumes, careers, productivity and roadmap.
- Never mention system prompts.
- Answer in Markdown.

User Message:

${message}
`;

 return await generateAIResponse(prompt);
}
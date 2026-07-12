"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { gemini } from "@/lib/gemini";
import { generateAIResponse } from "@/lib/ai";
import { createNotification } from "./notification";
import { addXP } from "./xp";

type ResumeAnalysis = {
	score: number;
	ats_score: number;
	strengths: string[];
	weaknesses: string[];
	missing_skills: string[];
	suggestions: string[];
};

function stripJsonResponse(text: string) {
	const trimmed = text.trim();

	const fencedMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
	if (fencedMatch?.[1]) {
		return fencedMatch[1].trim();
	}

	return trimmed;
}

function toStringArray(value: unknown) {
	if (!Array.isArray(value)) {
		return [] as string[];
	}

	return value
		.map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
		.filter((item) => item.length > 0);
}

function normalizeAnalysis(value: unknown): ResumeAnalysis {
	if (!value || typeof value !== "object") {
		throw new Error("Gemini returned an invalid resume analysis.");
	}

	const candidate = value as Record<string, unknown>;
	const score = Number(candidate.score);
	const atsScore = Number(candidate.ats_score);

	if (!Number.isFinite(score) || !Number.isFinite(atsScore)) {
		throw new Error("Gemini returned an invalid resume analysis.");
	}

	return {
		score,
		ats_score: atsScore,
		strengths: toStringArray(candidate.strengths),
		weaknesses: toStringArray(candidate.weaknesses),
		missing_skills: toStringArray(candidate.missing_skills),
		suggestions: toStringArray(candidate.suggestions),
	};
}

export async function analyzeResume(formData: FormData) {
	const supabase = await createSupabaseServerClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		throw new Error("Please login.");
	}

	const resumeFile = Array.from(formData.values()).find((value) => value instanceof File) as File | undefined;
if (!resumeFile) {
    throw new Error("Please upload a resume.");
}

if (!resumeFile.name.toLowerCase().endsWith(".txt")) {
    throw new Error("Please upload a TXT resume.");
}
	const resumeText = await resumeFile.text();

if (!resumeText.trim()) {
    throw new Error("Resume file is empty.");
}

	const prompt = [
		"You are an expert resume reviewer and ATS analyzer.",
		"Return ONLY valid JSON and no markdown, no code fences, and no extra commentary.",
		"Use exactly this format:",
		'{"score": number, "ats_score": number, "strengths": [], "weaknesses": [], "missing_skills": [], "suggestions": []}',
		"",
		"Resume Text:",
		resumeText,
	].join("\n");

	let analysis: ResumeAnalysis;

	try {
		const rawText = await generateAIResponse(prompt, "json");
		console.log("RAW AI RESPONSE:");
console.log(rawText);

		if (!rawText) {
			throw new Error("Gemini returned an empty response.");
		}

		const cleaned = stripJsonResponse(rawText);

console.log("AI RAW:");
console.log(cleaned);

analysis = normalizeAnalysis(JSON.parse(cleaned));
	} catch (error) {
		throw new Error(error instanceof Error ? error.message : "Unable to analyze the resume right now.");
	}
    console.log("========== DEBUG ==========");
console.log("USER ID:", user.id);

console.log({
  user_id: user.id,
  resume_name: resumeFile.name,
  score: analysis.score,
  ats_score: analysis.ats_score,
});
console.log("===========================");

	const { error: insertError } = await supabase.from("resume_analyses").insert({
		user_id: user.id,
		resume_name: resumeFile.name,
		resume_text: resumeText,
		score: analysis.score,
		ats_score: analysis.ats_score,
		strengths: analysis.strengths,
		weaknesses: analysis.weaknesses,
		missing_skills: analysis.missing_skills,
		suggestions: analysis.suggestions,
	});

	if (insertError) {
		throw new Error(insertError.message);
	}

	await createNotification(
  "📄 Resume Analyzed",
  `Your resume "${resumeFile.name}" has been analyzed successfully.`
);
await addXP(30);

return analysis;
}

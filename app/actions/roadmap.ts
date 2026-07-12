"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { gemini } from "@/lib/gemini";
import { generateAIResponse } from "@/lib/ai";
import { createNotification } from "./notification";
import { addXP } from "./xp";

export async function generateRoadmap(
	careerGoal: string,
	currentLevel: string,
	hoursPerDay: string,
	duration: string
) {
	const supabase = await createSupabaseServerClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		throw new Error("Unauthorized");
	}

	const prompt = [
		"You are an expert career mentor.",
		"",
		"Generate a learning roadmap.",
		"",
		"Return ONLY valid JSON.",
		"",
		"Format:",
		"",
		"{",
		'\"title\":\"\",',
		'\"overview\":\"\",',
		'\"months\":[',
		"{",
		'\"title\":\"\",',
		'\"topics\":[]',
		"}",
		"]",
		"}",
		"",
		`Career Goal: ${careerGoal}`,
		`Current Level: ${currentLevel}`,
		`Hours Per Day: ${hoursPerDay}`,
		`Duration: ${duration}`,
	].join("\n");

	const raw = await generateAIResponse(prompt, "json");

if (!raw) {
	throw new Error("Gemini returned an empty roadmap response.");
}

const cleaned = raw
	.replace(/^```json/i, "")
	.replace(/^```/i, "")
	.replace(/```$/, "")
	.trim();

let parsedRoadmap: any;

try {
	parsedRoadmap = JSON.parse(cleaned);
} catch {
	throw new Error("Gemini returned invalid JSON.");
}

	const { error } = await supabase.from("roadmap_history").insert({
		user_id: user.id,
		career_goal: careerGoal,
		roadmap_json: parsedRoadmap,
	});

	if (error) {
		throw new Error(error.message);
	}

	await createNotification(
  "🗺️ Roadmap Generated",
  `Your ${careerGoal} roadmap has been generated successfully.`
);
await createNotification(
  "🗺️ Roadmap Generated",
  `Your AI career roadmap has been generated successfully.`
);

await addXP(25);
return parsedRoadmap;
}

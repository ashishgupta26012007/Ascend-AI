"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { gemini } from "@/lib/gemini";
import { generateAIResponse } from "@/lib/ai";

type GoalRow = {
	title: string | null;
	description: string | null;
	status: string | null;
	deadline: string | null;
	progress: number | null;
};

type TaskRow = {
	title: string | null;
	description: string | null;
	completed: boolean | null;
	due_date: string | null;
};

function formatGoal(goal: GoalRow) {
	const parts = [goal.title?.trim() || "Untitled goal"];

	if (goal.status?.trim()) {
		parts.push(`Status: ${goal.status.trim()}`);
	}

	if (typeof goal.progress === "number") {
		parts.push(`Progress: ${goal.progress}%`);
	}

	if (goal.deadline?.trim()) {
		parts.push(`Deadline: ${goal.deadline.trim()}`);
	}

	if (goal.description?.trim()) {
		parts.push(`Description: ${goal.description.trim()}`);
	}

	return `- ${parts.join(" | ")}`;
}

function formatTask(task: TaskRow) {
	const parts = [task.title?.trim() || "Untitled task"];

	if (task.completed !== null && task.completed !== undefined) {
		parts.push(`Completed: ${task.completed ? "Yes" : "No"}`);
	}

	if (task.due_date?.trim()) {
		parts.push(`Due: ${task.due_date.trim()}`);
	}

	if (task.description?.trim()) {
		parts.push(`Description: ${task.description.trim()}`);
	}

	return `- ${parts.join(" | ")}`;
}

export async function generateMentorAdvice() {
	const supabase = await createSupabaseServerClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		return "Please login.";
	}

	const [{ data: goals, error: goalsError }, { data: tasks, error: tasksError }] = await Promise.all([
		supabase
			.from("goals")
			.select("title, description, status, deadline, progress")
			.eq("user_id", user.id)
			.order("deadline", { ascending: true, nullsFirst: false }),
		supabase
			.from("tasks")
			.select("title, description, completed, due_date")
			.eq("user_id", user.id)
			.order("due_date", { ascending: true, nullsFirst: false }),
	]);

	if (goalsError) {
		throw new Error(goalsError.message);
	}

	if (tasksError) {
		throw new Error(tasksError.message);
	}

	const goalRows = (goals ?? []) as GoalRow[];

	if (goalRows.length === 0) {
		return "Create your first goal to unlock AI mentoring.";
	}

	const taskRows = (tasks ?? []) as TaskRow[];

	const prompt = [
		"You are an AI Career Mentor.",
		"",
		"Current Goals:",
		goalRows.map(formatGoal).join("\n") || "- None",
		"",
		"Current Tasks:",
		taskRows.map(formatTask).join("\n") || "- None",
		"",
		"Give:",
		"1. Today's Priority",
		"2. Motivation",
		"3. Productivity Tip",
		"4. Next Action",
		"",
		"Keep answer under 120 words.",
	].join("\n");

	try {
    return await generateAIResponse(prompt);
} catch (error) {
    console.error(error);

    return `
## AI Mentor is busy

Google Gemini is currently under heavy load.

Please click **Refresh Advice** after a few seconds.

Your dashboard continues to work normally.
`;
}
}

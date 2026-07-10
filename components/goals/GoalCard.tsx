"use client";

import { useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteGoal } from "@/app/actions/goal";
import { EditGoalDialog } from "./EditGoalDialog";
import { CalendarDays, Clock3, Trash2 } from "lucide-react";

type Goal = {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	deadline: string;
	status: string;
	progress: number | null;
	updatedLabel: string;
};

type Props = {
	goal: Goal;
};

function getStatusVariant(status: string) {
	const normalized = status.trim().toLowerCase();

	if (["done", "completed", "complete", "finished"].includes(normalized)) {
		return "success" as const;
	}

	if (["blocked", "at risk", "paused"].includes(normalized)) {
		return "warning" as const;
	}

	return "outline" as const;
}

function getProgressVariant(progress: number  | null) {
    progress = progress ?? 0;
	if (progress >= 100) {
		return "success" as const;
	}

	if (progress >= 70) {
		return "default" as const;
	}

	return "outline" as const;
}

function formatDeadline(deadline: string) {
	if (!deadline) {
		return "No deadline";
	}

	const parsed = new Date(deadline);

	if (Number.isNaN(parsed.getTime())) {
		return deadline;
	}

	return new Intl.DateTimeFormat("en", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(parsed);
}

export default function GoalCard({ goal }: Props) {
	const [pending, startTransition] = useTransition();

	return (
		<article className="group relative rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-4 shadow-[0_24px_80px_rgba(2,6,23,0.24)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/10 sm:p-5">
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_30%)] opacity-80" />

			<div className="relative flex flex-col gap-4">
				<div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
  <div
    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transition-all duration-500"
    style={{
      width: `${goal.progress ?? 0}%`,
    }}
  />
</div>
				<div className="flex items-start justify-between gap-4">
					<div className="min-w-0 space-y-2">
						<div className="flex flex-wrap items-center gap-2">
							<h3 className="truncate text-lg font-semibold tracking-tight text-white sm:text-lg">
								{goal.title}
							</h3>
							<Badge variant={getStatusVariant(goal.status)}>{goal.status}</Badge>
						</div>

						<p className="text-sm leading-6 text-slate-300/90">{goal.subtitle}</p>
					</div>

					<div className="flex shrink-0 items-center gap-2">
						<EditGoalDialog goal={goal} />

						<Button
							type="button"
							variant="ghost"
							size="icon"
							className="size-9 rounded-2xl border border-white/10 bg-white/5 text-slate-200 hover:bg-red-500/20 hover:text-white"
							disabled={pending}
							onClick={() =>
								startTransition(async () => {
									if (confirm("Delete this goal?")) {
										await deleteGoal(goal.id);
									}
								})
							}
						>
							<Trash2 className="size-4 text-rose-300" />
						</Button>
					</div>
				</div>

				

				<div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3">
					<div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
						<Clock3 className="size-4" />
						<span>{goal.updatedLabel}</span>
						<span className="text-slate-600">•</span>
						<CalendarDays className="size-4" />
						<span>{formatDeadline(goal.deadline)}</span>
					</div>

					<Badge variant={getProgressVariant(goal.progress ?? 0)}>
                        {goal.progress ?? 0}% complete
                    </Badge>
				</div>
			</div>
		</article>
	);
}

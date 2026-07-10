"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { RefreshCw, Sparkles } from "lucide-react";

import { generateMentorAdvice } from "@/app/actions/mentor";
import { Button } from "@/components/ui/button";

export default function AIMentorCard() {
	const [advice, setAdvice] = useState<string>("");
	const [isLoading, setIsLoading] = useState(true);
	const [isRefreshing, startTransition] = useTransition();

	const loadAdvice = useCallback(async () => {
		setIsLoading(true);

		try {
			const result = await generateMentorAdvice();
			setAdvice(result);
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		void loadAdvice();
	}, [loadAdvice]);

	const handleRefresh = () => {
		startTransition(() => {
			void loadAdvice();
		});
	};

	return (
		<section className="rounded-[1.75rem] border border-border bg-card/70 p-5 text-white shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
			<div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
				<div className="space-y-2">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.28em] text-slate-300">
						<Sparkles className="size-3.5" />
						AI Mentor
					</div>
					<h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
						Mentor advice
					</h3>
					<p className="text-sm leading-6 text-slate-400">
						Personalized guidance based on your current goals and tasks.
					</p>
				</div>

				<Button
					type="button"
					variant="outline"
					onClick={handleRefresh}
					disabled={isLoading || isRefreshing}
					className="h-10 rounded-2xl border-white/10 bg-white/5 px-4 text-sm font-medium text-white hover:bg-white/10"
				>
					<RefreshCw className={`size-4 ${isLoading || isRefreshing ? "animate-spin" : ""}`} />
					Refresh Advice
				</Button>
			</div>

			<div className="mt-5 rounded-[1.5rem] border border-white/10 bg-background/55 p-4 sm:p-5">
				{isLoading ? (
					<p className="text-sm leading-6 text-slate-300">Loading AI mentor...</p>
				) : (
					<p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">{advice}</p>
				)}
			</div>
		</section>
	);
}

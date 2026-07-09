"use client";

import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent } from "react";
import { CalendarDays, Check, Loader2, Plus, X } from "lucide-react";

import { createGoal } from "@/app/actions/goal";
import { Button } from "@/components/ui/button";

type GoalDialogProps = {
	triggerClassName?: string;
};

function Dialog({
	open,
	onOpenChange,
	children,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	children: React.ReactNode;
}) {
	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onOpenChange(false);
			}
		}

		if (open) {
			window.addEventListener("keydown", handleKeyDown);
		}

		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onOpenChange]);

	if (!open) {
		return null;
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:px-6">
			<button
				type="button"
				aria-label="Close dialog overlay"
				className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
				onClick={() => onOpenChange(false)}
			/>
			<div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0A0F1D] text-slate-100 shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
				<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_24%)]" />
				<div className="relative">{children}</div>
			</div>
		</div>
	);
}

function DialogHeader({
	title,
	description,
	onClose,
}: {
	title: string;
	description: string;
	onClose: () => void;
}) {
	return (
		<div className="flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5 sm:px-8">
			<div className="space-y-1">
				<p className="text-xs uppercase tracking-[0.28em] text-sky-300/80">Goals</p>
				<h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
				<p className="max-w-xl text-sm leading-6 text-slate-400">{description}</p>
			</div>

			<Button
				type="button"
				variant="ghost"
				size="icon"
				onClick={onClose}
				className="size-10 rounded-2xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
			>
				<X className="size-4" />
			</Button>
		</div>
	);
}

function FieldShell({
	label,
	helper,
	children,
}: {
	label: string;
	helper?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="space-y-2">
			<div className="flex items-end justify-between gap-4">
				<label className="text-sm font-medium text-white">{label}</label>
				{helper ? <span className="text-xs text-slate-500">{helper}</span> : null}
			</div>
			{children}
		</div>
	);
}

const fieldClassName =
	"w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50 focus:bg-white/8 focus:ring-4 focus:ring-sky-400/10";

export function AddGoalDialog({ triggerClassName }: GoalDialogProps) {
	const formRef = useRef<HTMLFormElement | null>(null);
	const [open, setOpen] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [isSubmitting, startTransition] = useTransition();

	const defaultDeadline = useMemo(() => {
		return new Date().toISOString().slice(0, 10);
	}, []);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const form = event.currentTarget;
		const formData = new FormData(form);
		const title = String(formData.get("title") || "").trim();

		if (!title) {
			setError("Title is required.");
			return;
		}

		setError(null);

		startTransition(async () => {
			try {
				await createGoal(formData);
				form.reset();
				setOpen(false);
			} catch (submissionError) {
				setError(submissionError instanceof Error ? submissionError.message : "Unable to create goal.");
			}
		});
	}

	return (
		<>
			<Button
				type="button"
				onClick={() => setOpen(true)}
				className={
					triggerClassName ??
					"h-11 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.35)] hover:opacity-95"
				}
			>
				<Plus className="size-4" />
				  New Goal
			</Button>

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogHeader
					title="Create a new goal"
					description="Define a clear outcome, add a deadline, and send it straight to Supabase through a server action."
					onClose={() => setOpen(false)}
				/>

				<form ref={formRef} onSubmit={handleSubmit} className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
					<div className="grid gap-5">
						<FieldShell label="Title" helper="Required">
							<input
								name="title"
								required
								placeholder="Ship the portfolio refresh"
								className={fieldClassName}
								autoComplete="off"
							/>
						</FieldShell>

						<FieldShell label="Description" helper="Optional">
							<textarea
								name="description"
								rows={5}
								placeholder="Describe the outcome, context, and what success looks like."
								className={`${fieldClassName} resize-none`}
							/>
						</FieldShell>

						<FieldShell label="Deadline" helper="Optional">
							<div className="relative">
								<CalendarDays className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
								<input
									name="deadline"
									type="date"
									defaultValue={defaultDeadline}
									className={`${fieldClassName} pl-11 [color-scheme:dark]`}
								/>
							</div>
						</FieldShell>
					</div>

					{error ? (
						<div className="flex items-start gap-3 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
							<span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rose-400/15">
								<X className="size-3.5" />
							</span>
							<p>{error}</p>
						</div>
					) : null}

					<div className="flex flex-col-reverse gap-3 border-t border-white/8 pt-5 sm:flex-row sm:items-center sm:justify-end">
						<Button
							type="button"
							variant="outline"
							onClick={() => setOpen(false)}
							className="h-11 rounded-2xl border-white/10 bg-white/5 px-5 text-sm font-medium text-slate-200 hover:bg-white/10"
						>
							Cancel
						</Button>

						<Button
							type="submit"
							disabled={isSubmitting}
							className="h-11 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.35)] hover:opacity-95 disabled:opacity-70"
						>
							{isSubmitting ? (
								<>
									<Loader2 className="size-4 animate-spin" />
									Creating goal
								</>
							) : (
								<>
									<Check className="size-4" />
									Create goal
								</>
							)}
						</Button>
					</div>
				</form>
			</Dialog>
		</>
	);
}

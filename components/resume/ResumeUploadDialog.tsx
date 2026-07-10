"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { CheckCircle2, FileText, Loader2, Sparkles, Upload, X } from "lucide-react";

import { analyzeResume } from "@/app/actions/resume";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ResumeAnalysis = {
	score: number;
	ats_score: number;
	strengths: string[];
	weaknesses: string[];
	missing_skills: string[];
	suggestions: string[];
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function formatFileSize(size: number) {
	if (size < 1024) {
		return `${size} B`;
	}

	const kb = size / 1024;

	if (kb < 1024) {
		return `${kb.toFixed(1)} KB`;
	}

	return `${(kb / 1024).toFixed(1)} MB`;
}

function AnalysisCard({
	title,
	value,
	hint,
}: {
	title: string;
	value: string | number;
	hint: string;
}) {
	return (
		<div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
			<p className="text-xs uppercase tracking-[0.28em] text-slate-400">{title}</p>
			<p className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
				{value}
			</p>
			<p className="mt-2 text-sm leading-6 text-slate-400">{hint}</p>
		</div>
	);
}

function ListCard({ title, items }: { title: string; items: string[] }) {
	return (
		<div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
			<div className="flex items-center justify-between gap-3">
				<h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">{title}</h4>
				<Badge variant="outline">{items.length}</Badge>
			</div>

			<div className="mt-4 space-y-3">
				{items.length > 0 ? (
					items.map((item) => (
						<div key={item} className="flex gap-3 rounded-2xl border border-white/8 bg-background/40 px-4 py-3 text-sm leading-6 text-slate-200">
							<span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
								<CheckCircle2 className="size-3.5" />
							</span>
							<span>{item}</span>
						</div>
					))
				) : (
					<p className="rounded-2xl border border-dashed border-white/10 bg-background/30 px-4 py-3 text-sm leading-6 text-slate-400">
						No items reported.
					</p>
				)}
			</div>
		</div>
	);
}

export default function ResumeUploadDialog() {
	const fileInputRef = useRef<HTMLInputElement | null>(null);
	const [open, setOpen] = useState(false);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [isAnalyzing, setIsAnalyzing] = useState(false);

	const resetFlow = useCallback(() => {
		setSelectedFile(null);
		setAnalysis(null);
		setError(null);

		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	}, []);

	const onDrop = useCallback((acceptedFiles: File[]) => {
		const file = acceptedFiles[0];

		if (!file) {
			return;
		}

		setError(null);
		setAnalysis(null);
		setSelectedFile(file);
	}, []);

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
        accept: { "text/plain": [".txt"] },
		maxSize: MAX_FILE_SIZE,
		multiple: false,
		disabled: isAnalyzing,
		onDropRejected: (fileRejections) => {
			const rejection = fileRejections[0];
			const message = rejection?.errors[0]?.code === "file-too-large"
				? "File is too large. Maximum size is 5 MB."
                : "Please upload a valid TXT file.";

			setError(message);
		},
	});

	const canAnalyze = useMemo(() => Boolean(selectedFile) && !isAnalyzing, [selectedFile, isAnalyzing]);

	const handleAnalyze = useCallback(async () => {
		if (!selectedFile) {
			setError("Please choose a TXT resume first.");
			return;
		}

		setError(null);
		setIsAnalyzing(true);

		try {
			const formData = new FormData();
			formData.append("resume", selectedFile);

			const result = (await analyzeResume(formData)) as ResumeAnalysis;
			setAnalysis(result);
		} catch (submissionError) {
			setAnalysis(null);
			setError(submissionError instanceof Error ? submissionError.message : "Unable to analyze resume right now.");
		} finally {
			setIsAnalyzing(false);
		}
	}, [selectedFile]);

	const handleAnalyzeAnother = useCallback(() => {
		resetFlow();
	}, [resetFlow]);

	return (
		<>
			<Button
				type="button"
				onClick={() => setOpen(true)}
				className="h-11 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.35)] hover:opacity-95"
			>
				<Upload className="size-4" />
				Upload Resume
			</Button>

			{open ? (
				<div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:px-6">
					<button
						type="button"
						aria-label="Close resume dialog overlay"
						className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
						onClick={() => setOpen(false)}
					/>

<div className="relative z-10 w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0A0F1D] shadow-[0_30px_120px_rgba(0,0,0,0.55)]">						<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_24%)]" />

						<div className="relative flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5 sm:px-8">
							<div className="space-y-2">
								<div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.28em] text-slate-300">
									<Sparkles className="size-3.5" />
									Resume Review
								</div>
								<h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
									Upload and analyze your resume
								</h2>
								<p className="max-w-2xl text-sm leading-6 text-slate-400">
									Drop a TXT resume below and let AscendAI score it for ATS readiness, strengths, and actionable improvements.
								</p>
							</div>

							<Button
								type="button"
								variant="ghost"
								size="icon"
								onClick={() => setOpen(false)}
								className="size-10 rounded-2xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
							>
								<X className="size-4" />
							</Button>
						</div>

						<div className="relative grid gap-6 p-6 sm:p-8">
							{!analysis ? (
								<div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
									<div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.24)]">
										<div
											{...getRootProps()}
											className={`flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed px-6 py-10 text-center transition-all ${
												isDragActive
													? "border-cyan-400 bg-cyan-400/10"
													: "border-white/12 bg-background/35 hover:border-white/20 hover:bg-white/8"
											} ${isAnalyzing ? "pointer-events-none opacity-70" : ""}`}
										>
											<input {...getInputProps()} ref={fileInputRef} />

											<div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 via-cyan-500/20 to-emerald-400/20 text-cyan-200 shadow-[0_16px_50px_rgba(56,189,248,0.15)]">
												<FileText className="size-7" />
											</div>

											<h3 className="mt-5 text-lg font-semibold text-white">
												{isDragActive ? "Drop the TXT here" : "Drag and drop your resume"}
											</h3>
											<p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
												Only TXT files up to 5 MB are supported.
											</p>

											<div className="mt-5 flex flex-wrap items-center justify-center gap-2">
												<Badge variant="outline">TXT only</Badge>
												<Badge variant="outline">Max 5 MB</Badge>
											</div>
										</div>

										{selectedFile ? (
											<div className="mt-4 rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
												<div className="flex items-start justify-between gap-4">
													<div>
														<p className="text-xs uppercase tracking-[0.24em] text-slate-400">Selected File</p>
														<p className="mt-2 break-all text-sm font-medium text-white">{selectedFile.name}</p>
														<p className="mt-1 text-sm text-slate-400">{formatFileSize(selectedFile.size)}</p>
													</div>

													<Button
														type="button"
														variant="ghost"
														size="icon"
														onClick={resetFlow}
														className="size-9 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
													>
														<X className="size-4" />
													</Button>
												</div>
											</div>
										) : null}

										{error ? (
											<div className="mt-4 rounded-[1.25rem] border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
												{error}
											</div>
										) : null}

										<div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
											<p className="text-sm text-slate-400">
												Files stay in this session only. No upload happens until you click analyze.
											</p>

											<Button
												type="button"
												onClick={handleAnalyze}
												disabled={!canAnalyze}
												className="h-11 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.35)] hover:opacity-95 disabled:opacity-70"
											>
												{isAnalyzing ? (
													<>
														<Loader2 className="size-4 animate-spin" />
														Analyzing...
													</>
												) : (
													<>
														<Sparkles className="size-4" />
														Analyze Resume
													</>
												)}
											</Button>
										</div>
									</div>

									<div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
										<div className="space-y-2">
											<p className="text-xs uppercase tracking-[0.28em] text-slate-400">What you&apos;ll get</p>
											<h3 className="font-display text-xl font-semibold tracking-tight text-white">
												Structured feedback designed for action
											</h3>
										</div>

										<div className="grid gap-3">
											{[
												"Resume score and ATS score at a glance",
												"Strengths, weaknesses, and missing skills",
												"Suggestions you can act on immediately",
											].map((item) => (
												<div key={item} className="rounded-2xl border border-white/10 bg-background/45 px-4 py-3 text-sm leading-6 text-slate-200">
													{item}
												</div>
											))}
										</div>
									</div>
								</div>
							) : (
								<div className="grid gap-5">
									<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
										<AnalysisCard title="Resume Score" value={`${analysis.score}`} hint="Overall quality based on clarity, structure, and impact." />
										<AnalysisCard title="ATS Score" value={`${analysis.ats_score}`} hint="How well the resume is likely to pass an ATS scan." />
									</div>

									<div className="grid gap-4 xl:grid-cols-2">
										<ListCard title="Strengths" items={analysis.strengths} />
										<ListCard title="Weaknesses" items={analysis.weaknesses} />
									</div>

									<div className="grid gap-4 xl:grid-cols-2">
										<ListCard title="Missing Skills" items={analysis.missing_skills} />
										<ListCard title="Suggestions" items={analysis.suggestions} />
									</div>

									<div className="flex flex-col gap-3 border-t border-white/8 pt-4 sm:flex-row sm:items-center sm:justify-end">
										<Button
											type="button"
											variant="outline"
											onClick={handleAnalyzeAnother}
											className="h-11 rounded-2xl border-white/10 bg-white/5 px-5 text-sm font-medium text-slate-200 hover:bg-white/10"
										>
											Analyze Another Resume
										</Button>

										<Button
											type="button"
											onClick={() => setOpen(false)}
											className="h-11 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.35)] hover:opacity-95"
										>
											Close
										</Button>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			) : null}
		</>
	);
}

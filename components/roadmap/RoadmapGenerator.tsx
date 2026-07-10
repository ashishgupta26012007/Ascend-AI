"use client";

import { useState, useTransition } from "react";
import { generateRoadmap } from "@/app/actions/roadmap";
import { Button } from "@/components/ui/button";
import { Sparkles, Clock3, Target, CheckCircle2 } from "lucide-react";

export default function RoadmapGenerator() {
  const [careerGoal, setCareerGoal] = useState("");
  const [currentLevel, setCurrentLevel] = useState("Beginner");
  const [hoursPerDay, setHoursPerDay] = useState("2");
  const [duration, setDuration] = useState("6 Months");

  const [roadmap, setRoadmap] = useState<any>(null);

  const [isPending, startTransition] = useTransition();

  async function handleGenerate() {
    startTransition(async () => {
      try {
        const data = await generateRoadmap(
          careerGoal,
          currentLevel,
          hoursPerDay,
          duration
        );

        setRoadmap(data);
      } catch (err) {
        alert(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <div className="space-y-5">

      <input
        className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        placeholder="Career Goal"
        value={careerGoal}
        onChange={(e) => setCareerGoal(e.target.value)}
      />

      <select
        className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        value={currentLevel}
        onChange={(e) => setCurrentLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <input
        className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        placeholder="Hours per day"
        value={hoursPerDay}
        onChange={(e) => setHoursPerDay(e.target.value)}
      />

      <input
        className="w-full rounded-2xl border border-border bg-background/60 px-4 py-3 transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <Button
        onClick={handleGenerate}
        disabled={isPending}
        className="w-full rounded-2xl py-6 text-base font-semibold"
      >
        {isPending ? "Generating..." : "Generate Roadmap"}
      </Button>

      {roadmap && (
        <div className="rounded-3xl border border-border bg-card/60 p-6 space-y-6">

  <div className="flex items-center gap-3">
    <Sparkles className="text-primary" />
    <div>
      <h2 className="text-2xl font-bold">
        {roadmap.title}
      </h2>

      <p className="text-muted-foreground mt-1">
        {roadmap.overview}
      </p>
    </div>
  </div>

  <div className="space-y-5">

    {roadmap.months?.map((month: any, index: number) => (

      <div
        key={index}
        className="relative rounded-2xl border border-border bg-background/40 p-5"
      >

        <div className="absolute left-6 top-12 bottom-0 w-px bg-border" />

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {index + 1}
          </div>

          <div>
            <h3 className="font-semibold text-lg">
              {month.title}
            </h3>

            <p className="text-sm text-muted-foreground">
              Learning Phase
            </p>
          </div>

        </div>

        <div className="mt-5 ml-14 space-y-3">

          {month.topics?.map((topic: string) => (

            <div
              key={topic}
              className="flex items-center gap-3 rounded-xl border border-border bg-card/50 px-4 py-3"
            >
              <CheckCircle2 className="h-5 w-5 text-green-500" />

              <span>
                {topic}
              </span>

            </div>

          ))}

        </div>

      </div>

    ))}

  </div>

</div>
      )}

    </div>
  );
}
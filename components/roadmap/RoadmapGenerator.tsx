"use client";

import { useState, useTransition } from "react";
import { generateRoadmap } from "@/app/actions/roadmap";
import { Button } from "@/components/ui/button";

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
        className="w-full rounded-xl border p-3"
        placeholder="Career Goal"
        value={careerGoal}
        onChange={(e) => setCareerGoal(e.target.value)}
      />

      <select
        className="w-full rounded-xl border p-3"
        value={currentLevel}
        onChange={(e) => setCurrentLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <input
        className="w-full rounded-xl border p-3"
        placeholder="Hours per day"
        value={hoursPerDay}
        onChange={(e) => setHoursPerDay(e.target.value)}
      />

      <input
        className="w-full rounded-xl border p-3"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <Button
        onClick={handleGenerate}
        disabled={isPending}
        className="w-full"
      >
        {isPending ? "Generating..." : "Generate Roadmap"}
      </Button>

      {roadmap && (
        <div className="rounded-xl border p-5 space-y-5">

          <h2 className="text-2xl font-bold">
            {roadmap.title}
          </h2>

          <p>
            {roadmap.overview}
          </p>

          {roadmap.months?.map((month: any, index: number) => (
            <div
              key={index}
              className="rounded-lg border p-4"
            >
              <h3 className="font-semibold">
                {month.title}
              </h3>

              <ul className="list-disc ml-6 mt-2">
                {month.topics?.map((topic: string) => (
                  <li key={topic}>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
"use client";

import { useState, useTransition } from "react";
import { addSkill } from "@/app/actions/skillTracker";
import { Button } from "@/components/ui/button";

export default function SkillTrackerDialog() {
  const [name, setName] = useState("");
  const [progress, setProgress] = useState(0);
  const [target, setTarget] = useState(100);

  const [isPending, startTransition] = useTransition();

  async function handleSubmit() {
    if (!name.trim()) {
      alert("Please enter a skill.");
      return;
    }

    startTransition(async () => {
      try {
        await addSkill(name, progress, target);

        setName("");
        setProgress(0);
        setTarget(100);

        alert("Skill added successfully!");
      } catch (err) {
        alert(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <div className="space-y-4">

      <input
        className="w-full rounded-xl border p-3"
        placeholder="Skill Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        className="w-full rounded-xl border p-3"
        placeholder="Current Progress (%)"
        value={progress}
        onChange={(e) => setProgress(Number(e.target.value))}
      />

      <input
        type="number"
        className="w-full rounded-xl border p-3"
        placeholder="Target (%)"
        value={target}
        onChange={(e) => setTarget(Number(e.target.value))}
      />

      <Button
        onClick={handleSubmit}
        disabled={isPending}
        className="w-full"
      >
        {isPending ? "Saving..." : "Add Skill"}
      </Button>

    </div>
  );
}
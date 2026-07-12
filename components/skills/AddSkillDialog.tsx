"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { addSkill } from "@/app/actions/skill";

export default function AddSkillDialog() {
  const [name, setName] = useState("");
  const [progress, setProgress] = useState(0);
  const [target, setTarget] = useState(100);

  const [pending, startTransition] = useTransition();

  async function handleSave() {
    startTransition(async () => {
      try {
        await addSkill(name, progress, target);

        setName("");
        setProgress(0);
        setTarget(100);

        alert("Skill added successfully.");
      } catch (error) {
        alert(
          error instanceof Error
            ? error.message
            : "Failed to add skill."
        );
      }
    });
  }

  return (
    <div className="rounded-2xl border border-border bg-card/60 p-5 space-y-4">

      <div className="flex items-center gap-2">
        <Plus className="h-5 w-5" />
        <h2 className="font-semibold text-lg">
          Add Skill
        </h2>
      </div>

      <input
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Skill Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Current Progress"
        value={progress}
        onChange={(e) => setProgress(Number(e.target.value))}
      />

      <input
        type="number"
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Target"
        value={target}
        onChange={(e) => setTarget(Number(e.target.value))}
      />

      <Button
        className="w-full"
        disabled={pending}
        onClick={handleSave}
      >
        {pending ? "Saving..." : "Add Skill"}
      </Button>

    </div>
  );
}
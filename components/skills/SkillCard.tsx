"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { deleteSkill } from "@/app/actions/skill";

type SkillCardProps = {
  id: string;
  name: string;
  progress: number;
  target: number;
};

export default function SkillCard({
  id,
  name,
  progress,
  target,
}: SkillCardProps) {
  const percentage =
    target > 0 ? Math.min((progress / target) * 100, 100) : 0;
    async function handleDelete() {
  if (!confirm(`Delete "${name}"?`)) return;

  try {
    await deleteSkill(id);
  } catch (err) {
    console.error(err);
    alert("Failed to delete skill.");
  }
}

  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">
            {name}
          </h3>

          <p className="text-sm text-muted-foreground">
            {progress} / {target}
          </p>
        </div>

        <Button
          size="icon"
          variant="ghost"
          onClick={handleDelete}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <Progress value={percentage} />

      <div className="text-right text-sm text-muted-foreground">
        {Math.round(percentage)}%
      </div>

    </div>
  );
}
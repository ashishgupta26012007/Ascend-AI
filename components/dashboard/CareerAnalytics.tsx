"use client";

import { Trophy, Target, CheckCircle2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type Props = {
  xp: number;
  activeGoals: number;
  completedTasks: number;
  activeSkills: number;
};

export default function CareerAnalytics({
  xp,
  activeGoals,
  completedTasks,
  activeSkills,
}: Props) {
  const XP_PER_LEVEL = 100;

const level = Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
const currentXP = xp % XP_PER_LEVEL;
const progress = (currentXP / XP_PER_LEVEL) * 100;

  return (
    <Card className="bg-card/60">
      <CardHeader>
        <CardTitle>Career Analytics</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Level {level}
            </span>

            <span className="font-semibold">
  {currentXP} / {XP_PER_LEVEL} XP
</span>
          </div>

        <Progress value={progress} />
        </div>

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-xl border p-4">
            <Target className="mb-2 h-5 w-5 text-cyan-500" />
            <p className="text-2xl font-bold">
              {activeGoals}
            </p>
            <p className="text-sm text-muted-foreground">
              Active Goals
            </p>
          </div>

          <div className="rounded-xl border p-4">
            <CheckCircle2 className="mb-2 h-5 w-5 text-green-500" />
            <p className="text-2xl font-bold">
              {completedTasks}
            </p>
            <p className="text-sm text-muted-foreground">
              Completed Tasks
            </p>
          </div>

          <div className="rounded-xl border p-4">
            <Sparkles className="mb-2 h-5 w-5 text-yellow-500" />
            <p className="text-2xl font-bold">
              {activeSkills}
            </p>
            <p className="text-sm text-muted-foreground">
              Skills
            </p>
          </div>

          <div className="rounded-xl border p-4">
            <Trophy className="mb-2 h-5 w-5 text-orange-500" />
            <p className="text-2xl font-bold">
              {Math.min(100, Math.round((xp / 1000) * 100))}%
            </p>
            <p className="text-sm text-muted-foreground">
              Productivity
            </p>
          </div>

        </div>

      </CardContent>
    </Card>
  );
}
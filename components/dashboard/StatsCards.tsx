"use client";

import { Trophy, Target, Flame, CheckCircle2 } from "lucide-react";

type Props = {
  xp: number;
  level: number;
  streak: number;
  completedTasks: number;
};

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card p-5 shadow-sm transition hover:border-cyan-500/40">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function StatsCards({
  xp,
  level,
  streak,
  completedTasks,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="XP"
        value={xp}
        color="bg-cyan-500/20 text-cyan-400"
        icon={<Trophy className="h-6 w-6" />}
      />

      <StatCard
        title="Level"
        value={`Lv.${level}`}
        color="bg-purple-500/20 text-purple-400"
        icon={<Target className="h-6 w-6" />}
      />

      <StatCard
        title="Current Streak"
        value={`${streak} Days`}
        color="bg-orange-500/20 text-orange-400"
        icon={<Flame className="h-6 w-6" />}
      />

      <StatCard
        title="Completed Tasks"
        value={completedTasks}
        color="bg-green-500/20 text-green-400"
        icon={<CheckCircle2 className="h-6 w-6" />}
      />

    </div>
  );
}
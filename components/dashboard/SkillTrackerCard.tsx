"use client";

type Skill = {
  id: string;
  name: string;
  progress: number;
  target: number;
};

type Props = {
  skills: Skill[];
};

export default function SkillTrackerCard({ skills }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-6">

      <div className="mb-5">
        <h2 className="text-xl font-bold">
          Skill Progress
        </h2>

        <p className="text-sm text-muted-foreground">
          Track your learning progress.
        </p>
      </div>

      <div className="space-y-5">
        {skills.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No skills added yet.
          </p>
        ) : (
          skills.map((skill) => (
            <div key={skill.id}>

              <div className="mb-2 flex justify-between">

                <span className="font-medium">
                  {skill.name}
                </span>

                <span className="text-sm text-muted-foreground">
                  {skill.progress}%
                </span>

              </div>

              <div className="h-3 w-full rounded-full bg-secondary">

                <div
                  className="h-3 rounded-full bg-primary transition-all"
                  style={{
                    width: `${Math.min(skill.progress,100)}%`,
                  }}
                />

              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
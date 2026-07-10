"use client";

type Props = {
  roadmap: any;
};

export default function RoadmapCard({ roadmap }: Props) {
  if (!roadmap) return null;

  return (
    <div className="rounded-2xl border border-border bg-card/60 p-6 space-y-6">

      <div>
        <h2 className="text-2xl font-bold">
          {roadmap.title}
        </h2>

        <p className="mt-2 text-muted-foreground">
          {roadmap.overview}
        </p>
      </div>

      {roadmap.months?.map((month: any, index: number) => (
        <div
          key={index}
          className="rounded-xl border border-border p-4"
        >
          <h3 className="font-semibold text-lg">
            {month.title}
          </h3>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            {month.topics?.map((topic: string) => (
              <li key={topic}>
                {topic}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
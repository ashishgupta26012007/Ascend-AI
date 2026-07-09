"use client";

import { useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock3 } from "lucide-react";
import { toggleTask } from "@/app/actions/task";
import { Trash2 } from "lucide-react";
import { deleteTask } from "@/app/actions/task";
import { Pencil } from "lucide-react";
import { updateTask } from "@/app/actions/task";
import { EditTaskDialog } from "./EditTaskDialog";

type Props = {
  task: {
    id: string;
    title: string;
    subtitle: string;
    status: string;
    progress: number | null;
    dueLabel: string;
    description: string;
    dueDate: string;
  };
};

export default function TaskCard({ task }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="rounded-[1.5rem] border border-border bg-background/55 p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-medium">{task.title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {task.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={task.status === "Done" ? "success" : "outline"}>
            {task.status}
          </Badge>
          <EditTaskDialog task={task} />
         <Button
	size="icon"
	variant="ghost"
	className="h-9 w-9 rounded-xl hover:bg-red-500/10"
	disabled={pending}
	onClick={() =>
		startTransition(async () => {
			if (confirm("Delete this task?")) {
				await deleteTask(task.id);
			}
		})
	}
>
	<Trash2 className="h-4 w-4 text-red-500" />
</Button>

          {task.status !== "Done" && (
            <Button
	size="icon"
	className="h-9 w-9 rounded-xl"
	disabled={pending}
	onClick={() =>
		startTransition(async () => {
			await toggleTask(task.id, true);
		})
	}
>
	✔
</Button>
          )}
        </div>
      </div>

     <div className="mt-4 flex items-center justify-between">
  <div className="flex items-center gap-2 text-sm text-muted-foreground">
    <Clock3 className="h-4 w-4" />
    {task.dueLabel}
  </div>

  <Badge variant="outline">
  {task.progress ?? 0}%
</Badge>
</div>
    </div>
  );
}
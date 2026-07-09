"use client";

import { useState, useTransition } from "react";
import { createTask } from "@/app/actions/task";
import { Button } from "@/components/ui/button";

export function AddTaskDialog() {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  async function submit(formData: FormData) {
    startTransition(async () => {
      try {
        await createTask(formData);
        setOpen(false);
      } catch (e: any) {
  console.error(e);
  alert(e.message);
}
    });
  }

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>
        + New Task
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0A1020] p-6">
        <h2 className="mb-6 text-2xl font-bold text-white">
          Create Task
        </h2>

        <form action={submit} className="space-y-4">

          <input
            name="title"
            required
            placeholder="Task title"
            className="w-full rounded-xl border border-white/10 bg-transparent p-3"
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full rounded-xl border border-white/10 bg-transparent p-3"
          />

          <input
            type="date"
            name="deadline"
            className="w-full rounded-xl border border-white/10 bg-transparent p-3"
          />

          <div className="flex justify-end gap-3">

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={pending}>
              {pending ? "Creating..." : "Create Task"}
            </Button>

          </div>

        </form>
      </div>
    </div>
  );
}
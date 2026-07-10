"use client";

import { useEffect, useMemo, useState, useTransition, type FormEvent } from "react";
import { Pencil, CalendarDays, Check, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";

import { updateGoal } from "@/app/actions/goal";
import { Button } from "@/components/ui/button";

type Goal = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deadline: string;
};

type EditGoalDialogProps = {
  goal: Goal;
};

function Dialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    }

    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return createPortal(
  <div className="fixed inset-0 z-[99999] flex items-center justify-center px-4 py-6">
    <button
      type="button"
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    />

    <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0A0F1D] shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
      <div className="relative">
        {children}
      </div>
    </div>
  </div>,
  document.body
);
}

function DialogHeader({
  title,
  description,
  onClose,
}: {
  title: string;
  description: string;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between border-b border-white/10 px-8 py-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
          GOALS
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          {title}
        </h2>

        <p className="mt-3 text-slate-400">
          {description}
        </p>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="rounded-2xl"
      >
        <X />
      </Button>
    </div>
  );
}

function FieldShell({
  label,
  helper,
  children,
}: {
  label: string;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <label className="font-medium text-white">
          {label}
        </label>

        {helper && (
          <span className="text-xs text-slate-500">
            {helper}
          </span>
        )}
      </div>

      {children}
    </div>
  );
}

const fieldClass =
  "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-400";

function toDate(value: string) {
  if (!value) return "";

  return value.slice(0, 10);
}

export function EditGoalDialog({ goal }: EditGoalDialogProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, startTransition] = useTransition();

  const defaultDeadline = useMemo(
    () => toDate(goal.deadline),
    [goal.deadline]
  );

  const defaultDescription = useMemo(
    () => goal.description || goal.subtitle,
    [goal.description, goal.subtitle]
  );

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = event.currentTarget;

    const formData = new FormData(form);

    const title = String(formData.get("title") || "").trim();

    const description = String(
      formData.get("description") || ""
    ).trim();

    const deadline = String(
      formData.get("deadline") || ""
    ).trim();

    if (!title) {
      setError("Title is required.");
      return;
    }

    setError(null);

    startTransition(async () => {
      try {
        await updateGoal(
          goal.id,
          title,
          description,
          deadline
        );

        form.reset();

        setOpen(false);

        router.refresh();
      } catch (e) {
        setError(
          e instanceof Error
            ? e.message
            : "Unable to update goal."
        );
      }
    });
  }

  return (
    <>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        onClick={() => setOpen(true)}
        className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogHeader
          title="Edit goal"
          description="Update the goal title, description and deadline."
          onClose={() => setOpen(false)}
        />

        <form
          onSubmit={handleSubmit}
          className="space-y-6 px-8 py-6"
        >
          <FieldShell
            label="Title"
            helper="Required"
          >
            <input
              name="title"
              defaultValue={goal.title}
              className={fieldClass}
            />
          </FieldShell>

          <FieldShell
            label="Description"
            helper="Optional"
          >
            <textarea
              rows={5}
              name="description"
              defaultValue={defaultDescription}
              className={`${fieldClass} resize-none`}
            />
          </FieldShell>

          <FieldShell
            label="Deadline"
            helper="Optional"
          >
            <div className="relative">
              <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />

              <input
                type="date"
                name="deadline"
                defaultValue={defaultDeadline}
                className={`${fieldClass} pl-11`}
              />
            </div>
          </FieldShell>

          {error && (
            <div className="rounded-xl bg-red-500/10 p-3 text-red-300">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-sky-500 to-emerald-400 text-black"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Save Goal
                </>
              )}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
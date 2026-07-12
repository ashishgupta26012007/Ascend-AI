"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createNotification } from "./notification";
import { addXP } from "./xp";

export async function createGoal(formData: FormData) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "");
  const deadline = String(formData.get("deadline") || "");

  if (!title.trim()) {
    throw new Error("Title is required");
  }

  const { error } = await supabase.from("goals").insert({
    user_id: user.id,
    title,
    description,
    deadline,
    status: "active",
    progress: 0,
  });

  if (error) {
    throw error;
  }
  await createNotification(
  "🎯 New Goal Created",
  `Goal "${title}" has been added successfully.`
);

  await addXP(20);
  revalidatePath("/dashboard");
}

export async function updateGoal(
  goalId: string,
  title: string,
  description: string,
  deadline: string
) {
  "use server";

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("goals")
    .update({
      title,
      description,
      deadline: deadline || null,
    })
    .eq("id", goalId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}


export async function deleteGoal(goalId: string) {
  "use server";

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("goals")
    .delete()
    .eq("id", goalId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
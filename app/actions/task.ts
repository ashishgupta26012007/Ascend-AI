"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createNotification } from "./notification";
import { addXP } from "./xp";

export async function createTask(formData: FormData) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const deadline = String(formData.get("deadline") || "").trim();

  if (!title) {
    throw new Error("Task title is required.");
  }

  const { error } = await supabase
  .from("tasks")
  .insert({
    user_id: user.id,
    title,
    due_date: deadline || null,
    completed: false,
  });

  if (error) {
    console.log(error);
    throw new Error(error?.message || JSON.stringify(error));
  }

  await createNotification(
  "📝 New Task Created",
  `Task "${title}" has been added successfully.`
);

  await addXP(10);
  revalidatePath("/dashboard");
}
export async function toggleTask(taskId: string, completed: boolean) {
  "use server";

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("tasks")
    .update({
      completed,
    })
    .eq("id", taskId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}


export async function deleteTask(taskId: string) {
  "use server";

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", taskId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}

export async function updateTask(
  taskId: string,
  title: string,
  description: string,
  due_date: string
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
    .from("tasks")
    .update({
      title,
      description,
      due_date: due_date || null,
    })
    .eq("id", taskId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
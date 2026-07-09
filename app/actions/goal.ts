"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";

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

  revalidatePath("/dashboard");
}
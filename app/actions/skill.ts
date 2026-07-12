"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createNotification } from "./notification";
import { addXP } from "./xp";

export async function addSkill(
  name: string,
  progress: number,
  target: number
) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Please login.");
  }

  if (!name.trim()) {
    throw new Error("Skill name is required.");
  }

  const { error } = await supabase
    .from("skills")
    .insert({
  user_id: user.id,
  name,
  progress,
  target,
});

  if (error) {
    throw new Error(error.message);
  }

  await createNotification(
    "🚀 New Skill Added",
    `${name} has been added successfully.`
  );

  await addXP(15);

  revalidatePath("/dashboard");

  return true;
}
export async function deleteSkill(skillId: string) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("skills")
    .delete()
    .eq("id", skillId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  await createNotification(
    "🗑️ Skill Deleted",
    "Skill removed successfully."
  );

  revalidatePath("/dashboard");

  return true;
}
"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function addXP(amount: number) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { data: profile } = await supabase
    .from("profiles")
    .select("xp")
    .eq("id", user.id)
    .single();

  const currentXP = profile?.xp ?? 0;
  console.log("Profile Row:", profile);
  console.log("Current XP:", currentXP);
  console.log("Adding XP:", amount);

  const { error } = await supabase
    .from("profiles")
    .update({
      xp: currentXP + amount,
    })
    .eq("id", user.id);
    console.log("Updated XP:", currentXP + amount);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
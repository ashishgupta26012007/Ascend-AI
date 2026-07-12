"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";


export async function saveProfile(
  fullName: string,
  username: string,
  bio: string,
  targetRole: string,
  experienceLevel: string
) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase
    .from("profiles")
    .upsert(
      {
        id: user.id,
        full_name: fullName,
        username,
        bio,
        target_role: targetRole,
        experience_level: experienceLevel,
      },
      {
        onConflict: "id",
      }
    );

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");

  return {
    success: true,
  };
}
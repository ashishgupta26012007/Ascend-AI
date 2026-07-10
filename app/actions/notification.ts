"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function getNotifications() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data ?? [];
}

export async function createNotification(
  title: string,
  message: string
) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("Notification User:", user?.id);

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data, error } = await supabase
    .from("notifications")
    .insert({
      user_id: user.id,
      title,
      message,
    })
    .select();

  console.log("Notification Insert:", data);
  console.log("Notification Error:", error);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}

export async function markNotificationRead(id: string) {
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
}
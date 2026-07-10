"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";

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

    return true;
}
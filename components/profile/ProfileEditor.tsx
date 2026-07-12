"use client";

import { useState } from "react";
import { useTransition } from "react";
import { saveProfile } from "@/app/actions/profile";
import { Button } from "@/components/ui/button";

export default function ProfileEditor() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [isPending, startTransition] = useTransition();

  return (
    <div className="rounded-2xl border border-border bg-card/60 p-6 space-y-5">

      <div>
        <h2 className="text-xl font-semibold">
          Edit Profile
        </h2>

        <p className="text-sm text-muted-foreground">
          Update your public profile information.
        </p>
      </div>

      <input
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <textarea
        className="w-full rounded-xl border bg-background p-3"
        rows={4}
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <input
        className="w-full rounded-xl border bg-background p-3"
        placeholder="Target Role"
        value={targetRole}
        onChange={(e) => setTargetRole(e.target.value)}
      />

      <select
        className="w-full rounded-xl border bg-background p-3"
        value={experienceLevel}
        onChange={(e) => setExperienceLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <Button
  className="w-full"
  disabled={isPending}
  onClick={() =>
    startTransition(async () => {
      try {
        await saveProfile(
          fullName,
          username,
          bio,
          targetRole,
          experienceLevel
        );

        alert("Profile saved successfully.");
      } catch (error) {
        alert(
          error instanceof Error
            ? error.message
            : "Failed to save profile."
        );
      }
    })
  }
>
  {isPending ? "Saving..." : "Save Profile"}
</Button>

    </div>
  );
}
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, LogOut } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'

export function SignOutButton() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
  setIsSigningOut(true);

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error);
      return;
    }

    router.replace("/login");
  } catch (err) {
    console.error(err);
  } finally {
    setIsSigningOut(false);
  }
}

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="h-12 border-border bg-background/60 px-5 text-base hover:bg-muted"
    >
      {isSigningOut ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Signing out
        </>
      ) : (
        <>
          <LogOut className="size-4" />
          Sign out
        </>
      )}
    </Button>
  )
}
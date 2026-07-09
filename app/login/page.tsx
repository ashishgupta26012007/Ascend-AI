import { redirect } from 'next/navigation'

import { AuthForm } from './auth-form'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata = {
  title: 'Log in | Ascend AI',
  description: 'Sign in to your Ascend AI account or create a new one.',
}

export default async function LoginPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return <AuthForm />
}
import { redirect } from 'next/navigation'

import { createSupabaseServerClient } from '@/lib/supabase-server'
import { loadDashboardData } from '@/lib/dashboard-data'
import { DashboardView } from '@/components/dashboard/dashboard-view'

export const metadata = {
  title: 'Dashboard | Ascend AI',
  description: 'Live product dashboard for authenticated Ascend AI users.',
}

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const dashboardData = await loadDashboardData(supabase, user)

  return (
    <DashboardView data={dashboardData} />
  )
}
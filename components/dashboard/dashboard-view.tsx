import { AddGoalDialog } from "@/components/goals/AddGoalDialog";
import { AddTaskDialog } from "@/components/tasks/AddTaskDialog";
import { toggleTask } from "@/app/actions/task";
import Link from 'next/link'
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  Clock3,
  LayoutDashboard,
  ListTodo,
  Sparkles,
  Settings2,
  Target,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { SignOutButton } from '@/app/dashboard/sign-out-button'
import type { DashboardModel } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'

const sidebarItems = [
  { label: 'Dashboard', href: '#top', icon: LayoutDashboard },
  { label: 'Goals', href: '#goals', icon: Target },
  { label: 'Tasks', href: '#tasks', icon: ListTodo },
  { label: 'AI Mentor', href: '#mentor', icon: Bot },
  { label: 'Skills', href: '#skills', icon: Sparkles },
  { label: 'Settings', href: '#settings', icon: Settings2 },
] as const

const activityIcons: Record<DashboardModel['activities'][number]['icon'], LucideIcon> = {
  progress: TrendingUp,
  goal: Target,
  task: ListTodo,
  skill: Sparkles,
  chat: Bot,
}

function formatMetricValue(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

function MetricCard({ label, value, description, icon: Icon }: { label: string; value: number; description: string; icon: LucideIcon }) {
  return (
    <Card className="relative overflow-hidden bg-card/70">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
      <CardContent className="relative flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{formatMetricValue(value)}</p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-2xl border border-border bg-background/60 text-primary">
            <Icon className="size-5" />
          </span>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">{eyebrow}</p>
      <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  )
}

function SidebarLink({ label, href, icon: Icon, active }: { label: string; href: string; icon: LucideIcon; active?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-border hover:bg-background/60 hover:text-foreground',
        active && 'border-border bg-background/80 text-foreground shadow-sm shadow-black/20',
      )}
    >
      <span className="flex items-center gap-3">
        <span className={cn('flex size-8 items-center justify-center rounded-xl bg-muted/70', active && 'bg-primary/15 text-primary')}>
          <Icon className="size-4" />
        </span>
        {label}
      </span>
      <ArrowUpRight className="size-4 text-muted-foreground" />
    </Link>
  )
}

function SidebarProgress({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/60 p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-xl font-semibold tracking-tight">{value}</p>
    </div>
  )
}

function StatRow({ title, subtitle, value }: { title: string; subtitle: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/55 p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-lg font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
    </div>
  )
}

function TimelineBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
      <Icon className="size-3.5" />
      {label}
    </span>
  )
}

export function DashboardView({ data }: { data: DashboardModel }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-14%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/16 blur-[150px]" />
        <div className="absolute right-[4%] top-[8%] h-72 w-72 rounded-full bg-accent/14 blur-[130px]" />
        <div className="absolute bottom-[-12%] left-[6%] h-80 w-80 rounded-full bg-secondary/40 blur-[160px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1720px] flex-col gap-6 px-4 py-4 sm:px-6 lg:grid lg:grid-cols-[284px_minmax(0,1fr)] lg:px-6 lg:py-6">
        <aside className="glass flex flex-col gap-6 rounded-[2rem] border border-border p-5 shadow-2xl shadow-black/25 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-auto lg:p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl animated-gradient text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Ascend AI</p>
              <h1 className="font-display text-2xl font-semibold tracking-tight">Workspace</h1>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <SidebarProgress label="XP" value={formatMetricValue(data.metrics.xp)} />
            <SidebarProgress label="Streak" value={`${data.metrics.streak} days`} />
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <SidebarLink key={item.label} label={item.label} href={item.href} icon={item.icon} active={index === 0} />
            ))}
          </nav>

          <Separator />

          <div className="space-y-4">
            <Card id="skills" className="bg-card/60">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">Skills</CardTitle>
                    <CardDescription>{data.activeSkills} live skills tracked from Supabase</CardDescription>
                  </div>
                  <Badge variant="outline">Live</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.skills.length > 0 ? (
                  data.skills.map((skill) => (
                    <div key={skill.name} className="rounded-2xl border border-border bg-background/55 p-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium">{skill.name}</p>
                          <p className="text-xs text-muted-foreground">{skill.subtitle}</p>
                        </div>
                        <Badge variant="success">{skill.valueLabel}</Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-6 text-muted-foreground">No skill rows yet. Add a skill record in Supabase to populate this panel.</p>
                )}
              </CardContent>
            </Card>

            <Card id="settings" className="bg-card/60">
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Settings</CardTitle>
                <CardDescription>Account details and session controls.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <StatRow title="Account" subtitle={data.email || 'No email available'} value={data.displayName} />
                <StatRow title="Provider" subtitle="Supabase auth provider" value={data.provider} />
                <SignOutButton />
              </CardContent>
            </Card>
          </div>
        </aside>

        <main className="min-w-0 space-y-6 pb-6">
          <header className="glass sticky top-4 z-20 rounded-[1.75rem] border border-border p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{data.greeting}</Badge>
                  <TimelineBadge icon={CalendarDays} label="Live dashboard" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back, {data.displayName}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Everything below is driven by your current Supabase records.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" size="icon" className="relative size-11 rounded-2xl border-border bg-background/60">
                  <Bell className="size-4" />
                  {data.notificationCount > 0 ? <span className="absolute right-2 top-2 size-2 rounded-full bg-primary" /> : null}
                </Button>

                <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-3 py-2.5">
                  <Avatar className="size-10 border border-border bg-muted">
                    {data.avatarUrl ? <AvatarImage src={data.avatarUrl} alt={data.displayName} /> : null}
                    <AvatarFallback>{data.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{data.displayName}</p>
                    <p className="truncate text-xs text-muted-foreground">{data.email || 'Signed in with Supabase'}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section id="top" className="space-y-6 scroll-mt-24">
            <SectionHeading
              eyebrow="Dashboard"
              title={`Welcome back, ${data.displayName}`}
              description="Monitor momentum, keep the plan visible, and let real Supabase data drive the workspace."
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard label="XP" value={data.metrics.xp} description="Total live XP reflected from progress records and task completion." icon={TrendingUp} />
              <MetricCard label="Current streak" value={data.metrics.streak} description="Consecutive days with a recorded progress update." icon={Activity} />
              <MetricCard label="Weekly score" value={data.metrics.weeklyScore} description="A live weekly score derived from Supabase data." icon={BarChart3} />
              <MetricCard label="Active goals" value={data.metrics.activeGoals} description="Goals that are still in motion and not marked complete." icon={Target} />
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
            <Card id="progress" className="scroll-mt-24 bg-card/60">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <CardTitle>Progress chart</CardTitle>
                    <CardDescription>Last 7 days of live progress activity.</CardDescription>
                  </div>
                  <Badge variant="outline">{data.progressSeries.reduce((sum, day) => sum + day.value, 0)} updates</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {data.progressSeries.some((day) => day.value > 0) ? (
                  <div className="grid grid-cols-7 gap-3 sm:gap-4">
                    {data.progressSeries.map((day) => (
                      <div key={day.label} className="space-y-3">
                        <div className="flex h-44 items-end rounded-[1.5rem] border border-border bg-background/55 p-3">
                          <div className="flex w-full flex-col items-center justify-end gap-2">
                            <div className="flex h-full w-full items-end justify-center">
                              <div
                                className="w-full max-w-10 rounded-full bg-gradient-to-t from-primary via-accent to-cyan-300 shadow-lg shadow-primary/20"
                                style={{ height: `${day.height}%` }}
                              />
                            </div>
                            <div className="text-center">
                              <p className="text-xs font-medium text-muted-foreground">{day.label}</p>
                              <p className="text-sm font-semibold">{formatMetricValue(day.value)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[1.5rem] border border-dashed border-border bg-background/55 p-6 text-sm leading-6 text-muted-foreground">
                    No progress rows yet. Add records in the progress table to activate the chart.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card id="tasks" className="scroll-mt-24 bg-card/60">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle>Today&apos;s tasks</CardTitle>
                    <CardDescription>{data.completedTasks} completed, {data.openTasks} still open.</CardDescription>
                  </div>
                  <Badge variant={data.todayTasks.length > 0 ? 'success' : 'outline'}>
                    {data.todayTasks.length > 0 ? `${data.todayTasks.length} ready` : 'Empty'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">

  <div className="flex justify-end">
    <AddTaskDialog />
  </div>
                {data.todayTasks.length > 0 ? (
                  data.todayTasks.map((task) => (
                    <div key={task.title + task.dueLabel} className="rounded-[1.5rem] border border-border bg-background/55 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-medium">{task.title}</p>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">{task.subtitle}</p>
                        </div>
                        <div className="flex items-center gap-2">

  <Badge variant={task.status === "Done" ? "success" : "outline"}>
    {task.status}
  </Badge>

  {task.status !== "Done" && (
    <Button
      size="sm"
      onClick={async () => {
        await toggleTask(task.id, true);
      }}
    >
      ✔
    </Button>
  )}

</div>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <TimelineBadge icon={Clock3} label={task.dueLabel} />
                        {typeof task.progress === 'number' ? <Badge variant="outline">{Math.round(task.progress)}%</Badge> : null}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] border border-dashed border-border bg-background/55 p-6 text-sm leading-6 text-muted-foreground">
                    No tasks are due today. Add a task with today&apos;s date to surface it here.
                  </div>
                )}
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.22fr_0.78fr]">
            <Card id="goals" className="scroll-mt-24 bg-card/60">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
  <div>
    <CardTitle>Goals list</CardTitle>
    <CardDescription>
      Open goals pulled directly from Supabase.
    </CardDescription>
  </div>

  <div className="flex items-center gap-3">
    <Badge variant="outline">
      {data.goals.length} active
    </Badge>

    <AddGoalDialog />
  </div>
</div>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.goals.length > 0 ? (
                  data.goals.map((goal) => (
                    <div key={goal.title + goal.updatedLabel} className="rounded-[1.5rem] border border-border bg-background/55 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-medium">{goal.title}</p>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">{goal.subtitle}</p>
                        </div>
                        <Badge variant={goal.status === 'Done' ? 'success' : 'outline'}>{goal.status}</Badge>
                      </div>

                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{goal.updatedLabel}</span>
                          <span>{typeof goal.progress === 'number' ? `${Math.round(goal.progress)}%` : 'Live'}</span>
                        </div>
                        <Progress value={typeof goal.progress === 'number' ? goal.progress : 40} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] border border-dashed border-border bg-background/55 p-6 text-sm leading-6 text-muted-foreground">
                    No active goals yet. Create one in Supabase to populate the goals list.
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card id="mentor" className="scroll-mt-24 bg-card/60">
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <CardTitle>AI mentor</CardTitle>
                      <CardDescription>Context-aware guidance driven by live data.</CardDescription>
                    </div>
                    <Badge variant="default">Live</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-[1.5rem] border border-border bg-background/55 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-2xl animated-gradient text-primary-foreground">
                        <Bot className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Mentor insight</p>
                        <p className="mt-1 font-medium text-foreground">{data.mentorInsight}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <StatRow title="Prompt" subtitle="One click direction for the AI mentor" value={data.mentorPrompt} />
                    <StatRow title="Signals" subtitle="Real data currently feeding the workspace" value={`${data.metrics.xp} XP`} />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/60">
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <CardTitle>Recent activity</CardTitle>
                      <CardDescription>Latest rows across progress, goals, tasks, skills, and chats.</CardDescription>
                    </div>
                    <Badge variant="outline">{data.notificationCount} notifications</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {data.activities.length > 0 ? (
                    data.activities.map((activity) => {
                      const Icon = activityIcons[activity.icon]

                      return (
                        <div key={`${activity.title}-${activity.timeLabel}`} className="rounded-[1.4rem] border border-border bg-background/55 p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                              <Icon className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <p className="font-medium">{activity.title}</p>
                                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{activity.subtitle}</p>
                                </div>
                                <Badge variant="outline">{activity.timeLabel}</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="rounded-[1.5rem] border border-dashed border-border bg-background/55 p-6 text-sm leading-6 text-muted-foreground">
                      No activity records yet. Once rows land in Supabase, they will appear here automatically.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="settings" className="scroll-mt-24">
            <Card className="bg-card/60">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Account, provider, and session controls.</CardDescription>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{data.provider}</Badge>
                    <Badge variant="outline">{data.metrics.streak} day streak</Badge>
                    <Badge variant="outline">{data.notificationCount} notifications</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 lg:grid-cols-3">
                  <StatRow title="User" subtitle="Authenticated profile name" value={data.displayName} />
                  <StatRow title="Email" subtitle="Primary Supabase auth email" value={data.email || 'Not available'} />
                  <StatRow title="Avatar" subtitle="Loaded from the profile record if present" value={data.avatarUrl ? 'Connected' : 'Fallback initials'} />
                </div>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  )
}
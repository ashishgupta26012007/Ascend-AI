import type { SupabaseClient, User } from '@supabase/supabase-js'

type DashboardRow = Record<string, unknown>

export interface DashboardData {
  user: User
  profile: DashboardRow | null
  progressRows: DashboardRow[]
  goalsRows: DashboardRow[]
  tasksRows: DashboardRow[]
  skillsRows: DashboardRow[]
  chatsRows: DashboardRow[]
}

export interface DashboardModel {
  displayName: string
  initials: string
  email: string
  avatarUrl: string | null
  provider: string
  greeting: string
  metrics: {
    xp: number
    streak: number
    weeklyScore: number
    activeGoals: number
  }
  progressSeries: Array<{
    label: string
    value: number
    height: number
  }>
  todayTasks: Array<{
    id: string
    title: string
    subtitle: string
    status: string
    progress: number | null
    dueLabel: string
  }>
  goals: Array<{
    id: string
    title: string
    subtitle: string
    status: string
    progress: number | null
    updatedLabel: string
  }>
  skills: Array<{
    name: string
    subtitle: string
    valueLabel: string
  }>
  activities: Array<{
    title: string
    subtitle: string
    timeLabel: string
    timestamp: number
    icon: 'progress' | 'goal' | 'task' | 'skill' | 'chat'
  }>
  mentorInsight: string
  mentorPrompt: string
  notificationCount: number
  completedTasks: number
  openTasks: number
  activeSkills: number
}

function readString(row: DashboardRow | null | undefined, keys: string[]) {
  if (!row) {
    return null
  }

  for (const key of keys) {
    const value = row[key]
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim()
    }
  }

  return null
}

function readNumber(row: DashboardRow | null | undefined, keys: string[]) {
  if (!row) {
    return null
  }

  for (const key of keys) {
    const value = row[key]
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value
    }

    if (typeof value === 'string') {
      const parsed = Number(value)
      if (Number.isFinite(parsed)) {
        return parsed
      }
    }
  }

  return null
}

function readDate(row: DashboardRow | null | undefined, keys: string[]) {
  if (!row) {
    return null
  }

  for (const key of keys) {
    const value = row[key]
    if (!value) {
      continue
    }

    const date = value instanceof Date ? value : new Date(typeof value === 'number' ? value : String(value))
    if (!Number.isNaN(date.getTime())) {
      return date
    }
  }

  return null
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function formatRelativeTime(date: Date) {
  const diffMinutes = Math.round((date.getTime() - Date.now()) / 60000)
  const absoluteMinutes = Math.abs(diffMinutes)

  if (absoluteMinutes < 60) {
    return diffMinutes >= 0 ? `in ${absoluteMinutes}m` : `${absoluteMinutes}m ago`
  }

  const diffHours = Math.round(diffMinutes / 60)
  const absoluteHours = Math.abs(diffHours)

  if (absoluteHours < 24) {
    return diffHours >= 0 ? `in ${absoluteHours}h` : `${absoluteHours}h ago`
  }

  const diffDays = Math.round(diffHours / 24)
  const absoluteDays = Math.abs(diffDays)
  return diffDays >= 0 ? `in ${absoluteDays}d` : `${absoluteDays}d ago`
}

function initialsFromName(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function titleFromRow(row: DashboardRow, keys: string[], fallback: string) {
  return readString(row, keys) ?? fallback
}

function statusLabel(value: string | null) {
  const normalized = (value ?? 'active').toLowerCase()

  if (['done', 'completed', 'complete', 'published'].includes(normalized)) {
    return 'Done'
  }

  if (['blocked', 'paused', 'on hold'].includes(normalized)) {
    return 'Paused'
  }

  if (['todo', 'to-do', 'pending', 'ready'].includes(normalized)) {
    return 'Ready'
  }

  return value ? value[0]!.toUpperCase() + value.slice(1) : 'Active'
}

function isClosedStatus(value: string | null) {
  const normalized = (value ?? '').toLowerCase()
  return ['done', 'completed', 'complete', 'archived', 'cancelled', 'canceled'].includes(normalized)
}

function pickProfileRow(rows: DashboardRow[], user: User) {
  return (
    rows.find((row) => row.id === user.id || row.user_id === user.id || row.profile_id === user.id) ?? rows[0] ?? null
  )
}

function getDisplayName(profile: DashboardRow | null, user: User) {
  return (
    readString(profile, ['full_name', 'display_name', 'name', 'username']) ??
    readString(user.user_metadata as DashboardRow | null, ['full_name', 'name', 'display_name']) ??
    user.email?.split('@')[0] ??
    'User'
  )
}

function getAvatarUrl(profile: DashboardRow | null, user: User) {
  return readString(profile, ['avatar_url', 'photo_url', 'image_url']) ?? readString(user.user_metadata as DashboardRow | null, ['avatar_url'])
}

function getProgressValue(row: DashboardRow) {
  return (
    readNumber(row, ['value', 'progress', 'score', 'xp', 'points', 'completion', 'completion_percentage', 'percentage']) ??
    0
  )
}

function getRowDate(row: DashboardRow) {
  return readDate(row, ['updated_at', 'created_at', 'completed_at', 'due_at', 'due_date', 'scheduled_for', 'date'])
}

async function safeSelectRows(supabase: SupabaseClient, table: string) {
  const { data, error } = await supabase.from(table).select('*')
  if (error || !data) {
    return []
  }

  return data
}

function buildProgressSeries(progressRows: DashboardRow[]) {
  const today = startOfDay(new Date())
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(today)
    day.setDate(today.getDate() - (6 - index))
    const key = day.toISOString().slice(0, 10)

    return {
      key,
      label: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(day),
      day,
    }
  })

  const grouped = new Map<string, { value: number; rows: number }>()

  for (const row of progressRows) {
    const date = getRowDate(row)
    if (!date) {
      continue
    }

    const key = startOfDay(date).toISOString().slice(0, 10)
    const current = grouped.get(key) ?? { value: 0, rows: 0 }
    current.value += Math.max(getProgressValue(row), 1)
    current.rows += 1
    grouped.set(key, current)
  }

  const maxValue = Math.max(1, ...Array.from(grouped.values(), (item) => item.value))

  return days.map((day) => {
    const current = grouped.get(day.key)
    const value = current?.value ?? 0

    return {
      label: day.label,
      value,
      height: Math.max(10, Math.round((value / maxValue) * 100)),
    }
  })
}

function buildStreak(progressRows: DashboardRow[]) {
  const dateSet = new Set(
    progressRows
      .map((row) => getRowDate(row))
      .filter((date): date is Date => Boolean(date))
      .map((date) => startOfDay(date).toISOString().slice(0, 10)),
  )

  let streak = 0
  const cursor = startOfDay(new Date())

  while (true) {
    const key = cursor.toISOString().slice(0, 10)
    if (!dateSet.has(key)) {
      break
    }

    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

function buildWeeklyScore(progressRows: DashboardRow[], tasksRows: DashboardRow[], goalsRows: DashboardRow[]) {
  const numericScores = progressRows
    .map((row) => readNumber(row, ['weekly_score', 'score', 'progress', 'completion', 'completion_percentage', 'percentage']))
    .filter((value): value is number => typeof value === 'number' && Number.isFinite(value))

  if (numericScores.length > 0) {
    return Math.round(numericScores.reduce((sum, value) => sum + value, 0) / numericScores.length)
  }

  const completedTasks = tasksRows.filter((row) => isClosedStatus(readString(row, ['status']))).length
  const completedGoals = goalsRows.filter((row) => isClosedStatus(readString(row, ['status']))).length
  const denominator = tasksRows.length + goalsRows.length

  if (denominator === 0) {
    return 0
  }

  return Math.round(((completedTasks + completedGoals) / denominator) * 100)
}

function buildXp(progressRows: DashboardRow[], tasksRows: DashboardRow[], profile: DashboardRow | null) {
  const totalCandidates = progressRows
    .map((row) => readNumber(row, ['total_xp', 'current_xp', 'xp', 'points_total', 'points', 'score']))
    .filter((value): value is number => typeof value === 'number' && Number.isFinite(value))

  if (totalCandidates.length > 0) {
    return Math.round(Math.max(...totalCandidates))
  }

  const earnedCandidates = progressRows
    .map((row) => readNumber(row, ['xp_delta', 'earned_xp', 'points_earned', 'value']))
    .filter((value): value is number => typeof value === 'number' && Number.isFinite(value))

  if (earnedCandidates.length > 0) {
    return Math.round(earnedCandidates.reduce((sum, value) => sum + value, 0))
  }

  const profileXp = readNumber(profile, ['total_xp', 'xp', 'points'])
  if (typeof profileXp === 'number') {
    return Math.round(profileXp)
  }

  return tasksRows.filter((row) => isClosedStatus(readString(row, ['status']))).length * 25
}

function sortByDateDesc(rows: DashboardRow[]) {
  return [...rows].sort((left, right) => {
    const leftDate = getRowDate(left)?.getTime() ?? 0
    const rightDate = getRowDate(right)?.getTime() ?? 0
    return rightDate - leftDate
  })
}

function buildTodayTasks(tasksRows: DashboardRow[]) {
  const today = startOfDay(new Date()).getTime()

  return sortByDateDesc(tasksRows)
    .filter((row) => {
      const dueDate = getRowDate(row)
      const status = readString(row, ['status'])

      if (dueDate) {
        return startOfDay(dueDate).getTime() === today
      }

      return !isClosedStatus(status)
    })
    .slice(0, 5)
    .map((row) => {
      const title = titleFromRow(row, ['title', 'name', 'task', 'label'], 'Task')
      const subtitle = readString(row, ['description', 'notes', 'summary']) ?? 'Live task from Supabase'
      const status = statusLabel(readString(row, ['status']))
      const progress = readNumber(row, ['progress', 'completion', 'completion_percentage', 'percentage'])
      const dueDate = getRowDate(row)

     return {
    id: String(row.id),
    title,
    subtitle,
    status,
    progress,
    dueLabel: dueDate
      ? `${formatDate(dueDate)} at ${formatTime(dueDate)}`
      : "No due date",
}
    })
}

function buildGoals(goalsRows: DashboardRow[]) {
  return sortByDateDesc(goalsRows)
    .filter((row) => !isClosedStatus(readString(row, ['status'])))
    .slice(0, 6)
    .map((row) => {
      const title = titleFromRow(row, ['title', 'name', 'goal'], 'Goal')
      const subtitle = readString(row, ['description', 'notes', 'summary']) ?? 'Current live goal'
      const status = statusLabel(readString(row, ['status']))
      const progress = readNumber(row, ['progress', 'completion', 'completion_percentage', 'percentage'])
      const updatedAt = getRowDate(row)

      return {
        id: String(row.id),
        title,
        subtitle,
        status,
        progress,
        updatedLabel: updatedAt ? `Updated ${formatDate(updatedAt)}` : 'Recently updated',
      }
    })
}

function buildSkills(skillsRows: DashboardRow[]) {
  return sortByDateDesc(skillsRows)
    .slice(0, 4)
    .map((row) => {
      const name = titleFromRow(row, ['name', 'title', 'skill'], 'Skill')
      const subtitle = readString(row, ['category', 'description', 'level']) ?? 'Tracked in Supabase'
      const value = readNumber(row, ['progress', 'level', 'score', 'completion', 'completion_percentage'])

      return {
        name,
        subtitle,
        valueLabel: typeof value === 'number' ? `${Math.round(value)}%` : 'Active',
      }
    })
}

function buildActivities(data: DashboardData) {
  const sources = [
    {
      rows: data.progressRows,
      icon: 'progress' as const,
      titleKeys: ['title', 'name', 'label'],
      subtitleKeys: ['description', 'notes', 'summary'],
      fallback: 'Progress update',
    },
    {
      rows: data.goalsRows,
      icon: 'goal' as const,
      titleKeys: ['title', 'name', 'goal'],
      subtitleKeys: ['description', 'notes', 'summary'],
      fallback: 'Goal updated',
    },
    {
      rows: data.tasksRows,
      icon: 'task' as const,
      titleKeys: ['title', 'name', 'task', 'label'],
      subtitleKeys: ['description', 'notes', 'summary'],
      fallback: 'Task updated',
    },
    {
      rows: data.skillsRows,
      icon: 'skill' as const,
      titleKeys: ['name', 'title', 'skill'],
      subtitleKeys: ['category', 'description', 'level'],
      fallback: 'Skill tracked',
    },
    {
      rows: data.chatsRows,
      icon: 'chat' as const,
      titleKeys: ['title', 'subject', 'prompt'],
      subtitleKeys: ['message', 'content', 'summary', 'reply'],
      fallback: 'AI chat',
    },
  ]

  return sources
    .flatMap(({ rows, icon, titleKeys, subtitleKeys, fallback }) => {
      return sortByDateDesc(rows).slice(0, 4).map((row) => {
        const date = getRowDate(row) ?? new Date()
        const title = readString(row, titleKeys) ?? fallback
        const subtitle = readString(row, subtitleKeys) ?? 'Live record from Supabase'

        return {
          title,
          subtitle,
          timeLabel: formatRelativeTime(date),
          timestamp: date.getTime(),
          icon,
        }
      })
    })
    .sort((left, right) => right.timestamp - left.timestamp)
    .slice(0, 8)
}

function buildMentorInsight(metrics: DashboardModel['metrics'], goals: DashboardModel['goals'], tasks: DashboardModel['todayTasks']) {
  const topGoal = goals[0]?.title ?? 'your next goal'
  const topTask = tasks[0]?.title ?? 'a focused task'

  return `You have a ${metrics.streak}-day streak, ${metrics.activeGoals} live goals, and ${metrics.weeklyScore}% weekly score. Push ${topGoal} forward by starting with ${topTask}.`
}

function buildMentorPrompt(goals: DashboardModel['goals'], tasks: DashboardModel['todayTasks']) {
  const topGoal = goals[0]?.title
  const topTask = tasks[0]?.title

  if (topGoal && topTask) {
    return `Ask the mentor to break ${topGoal} into the next step after ${topTask}.`
  }

  if (topGoal) {
    return `Ask the mentor for the highest-leverage next action on ${topGoal}.`
  }

  if (topTask) {
    return `Ask the mentor how to turn ${topTask} into a repeatable workflow.`
  }

  return 'Ask the mentor to create your first focused goal and task sequence.'
}

export async function loadDashboardData(supabase: SupabaseClient, user: User): Promise<DashboardModel> {
  const [profileRows, progressRows, goalsRows, tasksRows, skillsRows, chatsRows] = await Promise.all([
    safeSelectRows(supabase, 'profiles'),
    safeSelectRows(supabase, 'progress'),
    safeSelectRows(supabase, 'goals'),
    safeSelectRows(supabase, 'tasks'),
    safeSelectRows(supabase, 'skills'),
    safeSelectRows(supabase, 'ai_chats'),
  ])

  const profile = pickProfileRow(profileRows, user)
  const displayName = getDisplayName(profile, user)
  const email = user.email ?? readString(profile, ['email']) ?? ''
  const avatarUrl = getAvatarUrl(profile, user)
  const provider = user.app_metadata?.provider ?? 'email'
  const greetingHour = new Date().getHours()
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening'

  const todayTasks = buildTodayTasks(tasksRows)
  const goals = buildGoals(goalsRows)
  const skills = buildSkills(skillsRows)
  const metrics = {
    xp: buildXp(progressRows, tasksRows, profile),
    streak: buildStreak(progressRows),
    weeklyScore: buildWeeklyScore(progressRows, tasksRows, goalsRows),
    activeGoals: goals.length,
  }

  const activities = buildActivities({ profile, progressRows, goalsRows, tasksRows, skillsRows, chatsRows, user })

  return {
    displayName,
    initials: initialsFromName(displayName),
    email,
    avatarUrl,
    provider,
    greeting,
    metrics,
    progressSeries: buildProgressSeries(progressRows),
    todayTasks,
    goals,
    skills,
    activities,
    mentorInsight: buildMentorInsight(metrics, goals, todayTasks),
    mentorPrompt: buildMentorPrompt(goals, todayTasks),
    notificationCount: activities.filter((activity) => activity.timestamp >= Date.now() - 7 * 24 * 60 * 60 * 1000).length,
    completedTasks: tasksRows.filter((row) => isClosedStatus(readString(row, ['status']))).length,
    openTasks: tasksRows.filter((row) => !isClosedStatus(readString(row, ['status']))).length,
    activeSkills: skills.length,
  }
}
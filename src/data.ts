import { addMonths, endOfWeek, todayIndex } from './lib'

/* ---------- Profile ---------- */

export type Quest = {
  id: string
  title: string
  category: string
  time: string
  xp: number
  done: boolean
}

export const INITIAL_QUESTS: Quest[] = [
  { id: 'q1', title: 'Morning pages', category: 'Mind', time: '7:30 am', xp: 30, done: true },
  { id: 'q2', title: '20-minute run', category: 'Body', time: '8:15 am', xp: 50, done: true },
  { id: 'q3', title: 'Deep work: outline the next chapter', category: 'Craft', time: '10:00 am', xp: 80, done: true },
  { id: 'q4', title: 'Read twenty pages', category: 'Mind', time: '6:30 pm', xp: 40, done: false },
  { id: 'q5', title: 'Evening reflection', category: 'Reflection', time: '9:30 pm', xp: 30, done: false },
]

export const HORIZONS = ['1 year', '6 months', '3 months', '1 month', 'This week'] as const
export type Horizon = (typeof HORIZONS)[number]

export type Goal = {
  id: string
  title: string
  category: string
  progress: number // 0–100
  target: Date
  weekday?: boolean
}

export const GOALS: Record<Horizon, Goal[]> = {
  '1 year': [
    { id: 'g1', title: 'Launch my first product', category: 'Career', progress: 38, target: addMonths(12) },
    { id: 'g2', title: 'Run a half marathon', category: 'Body', progress: 45, target: addMonths(11) },
  ],
  '6 months': [
    { id: 'g3', title: 'Build a six-month savings runway', category: 'Finance', progress: 58, target: addMonths(6) },
    { id: 'g4', title: 'Publish twelve essays', category: 'Craft', progress: 33, target: addMonths(6) },
  ],
  '3 months': [
    { id: 'g5', title: 'Read twelve books', category: 'Mind', progress: 50, target: addMonths(3) },
    { id: 'g6', title: 'Write every single day', category: 'Craft', progress: 72, target: addMonths(3) },
  ],
  '1 month': [
    { id: 'g7', title: 'Meditate on 25 days', category: 'Mind', progress: 64, target: addMonths(1) },
    { id: 'g8', title: 'Ship my portfolio site', category: 'Career', progress: 40, target: addMonths(1) },
  ],
  'This week': [
    { id: 'g9', title: 'Complete four workouts', category: 'Body', progress: 75, target: endOfWeek(), weekday: true },
    { id: 'g10', title: 'Finish the chapter outline', category: 'Craft', progress: 60, target: endOfWeek(), weekday: true },
  ],
}

const WEEK_SAMPLE = [
  { day: 'Mon', xp: 180 },
  { day: 'Tue', xp: 240 },
  { day: 'Wed', xp: 120 },
  { day: 'Thu', xp: 300 },
  { day: 'Fri', xp: 210 },
  { day: 'Sat', xp: 160 },
  { day: 'Sun', xp: 140 },
]

export type WeekDay = { day: string; xp: number; isToday: boolean; isFuture: boolean }

/** Sample activity for the current week; days that haven't happened yet are empty. */
export function getWeek(): WeekDay[] {
  const t = todayIndex()
  return WEEK_SAMPLE.map((d, i) => ({
    day: d.day,
    xp: i > t ? 0 : d.xp,
    isToday: i === t,
    isFuture: i > t,
  }))
}

/* ---------- Community ---------- */

export const POST_CATEGORIES = ['Habits', 'Fitness', 'Career', 'Mindset', 'Reading', 'Wins'] as const
export type PostCategory = (typeof POST_CATEGORIES)[number]

export type Post = {
  id: number
  user: string
  level: number
  time: string
  category: PostCategory
  text: string
  likes: number
  comments: number
  liked: boolean
}

export const INITIAL_POSTS: Post[] = [
  {
    id: 1,
    user: 'mara.writes',
    level: 12,
    time: '25 min ago',
    category: 'Habits',
    text: 'Day 41 of writing before I check my phone. The first week felt impossible. Now the morning is the one part of my day that belongs entirely to me.',
    likes: 84,
    comments: 12,
    liked: false,
  },
  {
    id: 2,
    user: 'tomasruns',
    level: 9,
    time: '1 hr ago',
    category: 'Fitness',
    text: 'Ran my first 10k without stopping. I was the slowest person at the start line and I could not be prouder. Half marathon in October is next.',
    likes: 126,
    comments: 19,
    liked: true,
  },
  {
    id: 3,
    user: 'elena_k',
    level: 15,
    time: '2 hr ago',
    category: 'Career',
    text: "I finally asked for the promotion conversation I'd been avoiding for eight months. Wrote down three points, said them out loud in the car first. It went better than any version in my head.",
    likes: 212,
    comments: 34,
    liked: false,
  },
  {
    id: 4,
    user: 'dev.notes',
    level: 6,
    time: '4 hr ago',
    category: 'Mindset',
    text: "Reminder to myself: motivation is a terrible manager. Systems show up on the days I don't. Laying out my running shoes the night before is about 80% of the battle.",
    likes: 67,
    comments: 8,
    liked: false,
  },
  {
    id: 5,
    user: 'priya.reads',
    level: 11,
    time: '6 hr ago',
    category: 'Reading',
    text: "Finished Four Thousand Weeks. My biggest takeaway: you will never clear the backlog, so choose what deserves to stay on it. Does anyone have a follow-up read to suggest?",
    likes: 58,
    comments: 23,
    liked: false,
  },
  {
    id: 6,
    user: 'jonah_m',
    level: 4,
    time: '8 hr ago',
    category: 'Wins',
    text: 'One week of no screens after 9 pm. Slept more than seven hours five nights in a row, which has not happened in over a year.',
    likes: 143,
    comments: 15,
    liked: false,
  },
  {
    id: 7,
    user: 'sofia.lin',
    level: 14,
    time: 'Yesterday',
    category: 'Mindset',
    text: "I gave up on the perfect morning routine. A clear desk and ten quiet minutes is the whole routine now. Strangely, it's the first one I've kept.",
    likes: 189,
    comments: 27,
    liked: false,
  },
  {
    id: 8,
    user: 'kwame.b',
    level: 8,
    time: '2 days ago',
    category: 'Career',
    text: 'Three months ago I could not explain what I wanted from my work. This week I wrote a one-page note about it and shared it with my manager. Clarity first, then everything else.',
    likes: 97,
    comments: 11,
    liked: false,
  },
]

export const SAMPLE_COMMENTS: Array<{ user: string; text: string }> = [
  { user: 'ana.v', text: 'This is exactly the push I needed today. Thank you for sharing it.' },
  { user: 'lucas_h', text: 'Keep going. The small days are what add up.' },
  { user: 'noor.t', text: 'Saving this one for the next time I feel stuck.' },
  { user: 'ben.okafor', text: 'Congratulations. That took real consistency.' },
]

/* ---------- Mentor ---------- */

export const MENTOR_CHIPS = ['Review my progress', 'Create my daily quests', 'Build a weekly plan'] as const
export type MentorChip = (typeof MENTOR_CHIPS)[number]

export const CONSISTENCY = [
  { label: 'Mind', value: 86 },
  { label: 'Craft', value: 71 },
  { label: 'Body', value: 64 },
]

export const WEEK_PLAN = [
  { day: 'Mon', title: 'Set your priorities', detail: 'Write down the three outcomes that matter most this week.' },
  { day: 'Tue', title: 'Two deep work blocks', detail: 'Fifty minutes each on the portfolio site, phone out of sight.' },
  { day: 'Wed', title: 'Strength session', detail: 'Forty minutes of training, then ten minutes of stretching.' },
  { day: 'Thu', title: 'Draft one essay', detail: 'Outline in the morning, write the first draft after lunch.' },
  { day: 'Fri', title: 'Review and adjust', detail: 'Check progress against your goals and move what slipped.' },
  { day: 'Sat', title: 'Long easy run', detail: 'Five kilometres at a conversational pace, then a slow breakfast.' },
  { day: 'Sun', title: 'Weekly reflection', detail: 'Ten quiet minutes to note what worked, then prepare Monday.' },
]

export const SUGGESTED_QUESTS = [
  { title: 'Morning pages', category: 'Mind', xp: 30 },
  { title: '20-minute run', category: 'Body', xp: 50 },
  { title: 'Deep work block on the portfolio site', category: 'Craft', xp: 60 },
  { title: 'Read twenty pages', category: 'Mind', xp: 40 },
  { title: 'Evening reflection', category: 'Reflection', xp: 30 },
]

export const GENERIC_REPLY =
  "That's a worthwhile place to start. Let's turn it into one small step you can finish today, then build from there. What would make today feel like a win?"

export const GOAL_OPTIONS = [
  'Focus',
  'Fitness',
  'Career',
  'Learning',
  'Relationships',
  'Mindset',
  'Habits',
  'Creativity',
]

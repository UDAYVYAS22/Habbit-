export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Profile {
  id: string
  name: string
  couple_id: string | null
  created_at: string
  updated_at: string
}

export interface Couple {
  id: string
  invite_code: string
  created_at: string
}

export interface Habit {
  id: string
  owner_id: string
  title: string
  is_shared: boolean
  created_at: string
}

export interface HabitLog {
  id: string
  habit_id: string
  user_id: string
  log_date: string
  created_at: string
}
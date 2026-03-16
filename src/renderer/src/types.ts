export type Priority = 'Glow' | 'Steady' | 'Deep'

export type Filter = 'all' | 'open' | 'done'

export type Task = {
  id: number
  title: string
  note: string
  priority: Priority
  done: boolean
  createdAt: string
}

export type TaskAction =
  | { type: 'add'; payload: { title: string; note: string; priority: Priority } }
  | { type: 'toggle'; payload: { id: number } }
  | { type: 'remove'; payload: { id: number } }

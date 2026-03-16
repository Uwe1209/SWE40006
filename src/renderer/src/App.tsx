import { useMemo, useReducer, useState } from 'react'
import FocusLaneSummary from './components/FocusLaneSummary'
import HeroPanel from './components/HeroPanel'
import TaskBoard from './components/TaskBoard'
import TaskComposer from './components/TaskComposer'
import { Filter, Task, TaskAction } from './types'

const starterTasks: Task[] = [
  {
    id: 1,
    title: 'Shape the landing concept',
    note: 'Pick the strongest headline and keep the layout airy.',
    priority: 'Glow',
    done: false,
    createdAt: '2026-03-16T08:00:00.000Z'
  },
  {
    id: 2,
    title: 'Polish the installer assets',
    note: 'Double-check icon sizes and product naming before packaging.',
    priority: 'Deep',
    done: false,
    createdAt: '2026-03-16T06:45:00.000Z'
  },
  {
    id: 3,
    title: 'Capture a quick walkthrough',
    note: 'Record a short demo once the build is stable.',
    priority: 'Steady',
    done: true,
    createdAt: '2026-03-15T15:30:00.000Z'
  }
]

function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add':
      return [
        {
          id: Date.now(),
          title: action.payload.title,
          note: action.payload.note,
          priority: action.payload.priority,
          done: false,
          createdAt: new Date().toISOString()
        },
        ...state
      ]
    case 'toggle':
      return state.map((task) =>
        task.id === action.payload.id ? { ...task, done: !task.done } : task
      )
    case 'remove':
      return state.filter((task) => task.id !== action.payload.id)
    default:
      return state
  }
}

function App(): React.JSX.Element {
  const [tasks, dispatch] = useReducer(taskReducer, starterTasks)
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTasks = useMemo(() => {
    if (filter === 'open') return tasks.filter((task) => !task.done)
    if (filter === 'done') return tasks.filter((task) => task.done)
    return tasks
  }, [filter, tasks])

  const completedCount = tasks.filter((task) => task.done).length
  const focusScore = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)

  return (
    <main className="dashboard-shell">
      <HeroPanel
        completedCount={completedCount}
        focusScore={focusScore}
        totalCount={tasks.length}
      />

      <FocusLaneSummary tasks={tasks} />

      <section className="workspace-grid">
        <TaskComposer
          onAddTask={(task) => {
            dispatch({ type: 'add', payload: task })
          }}
        />

        <TaskBoard
          filter={filter}
          tasks={filteredTasks}
          onFilterChange={setFilter}
          onRemoveTask={(id) => dispatch({ type: 'remove', payload: { id } })}
          onToggleTask={(id) => dispatch({ type: 'toggle', payload: { id } })}
        />
      </section>
    </main>
  )
}

export default App

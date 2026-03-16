import { formatDistanceToNow } from 'date-fns'
import { Task } from '../types'

const priorityTone: Record<Task['priority'], string> = {
  Glow: 'priority-glow',
  Steady: 'priority-steady',
  Deep: 'priority-deep'
}

type TaskCardProps = {
  task: Task
  onToggle: (id: number) => void
  onRemove: (id: number) => void
}

function TaskCard({ task, onToggle, onRemove }: TaskCardProps): React.JSX.Element {
  return (
    <article className={task.done ? 'task-card done' : 'task-card'}>
      <div className="task-main">
        <button
          aria-label={task.done ? `Mark ${task.title} as open` : `Mark ${task.title} as done`}
          className={task.done ? 'toggle-dot done' : 'toggle-dot'}
          onClick={() => onToggle(task.id)}
          type="button"
        />

        <div>
          <div className="task-title-row">
            <h3>{task.title}</h3>
            <span className={`priority-badge ${priorityTone[task.priority]}`}>{task.priority}</span>
          </div>
          <p>{task.note}</p>
          <p className="task-meta">
            Added {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>

      <button className="ghost-button" onClick={() => onRemove(task.id)} type="button">
        Remove
      </button>
    </article>
  )
}

export default TaskCard

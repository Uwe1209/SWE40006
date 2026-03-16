import { Filter, Task } from '../types'
import TaskCard from './TaskCard'

type TaskBoardProps = {
  filter: Filter
  tasks: Task[]
  onFilterChange: (filter: Filter) => void
  onToggleTask: (id: number) => void
  onRemoveTask: (id: number) => void
}

function TaskBoard({
  filter,
  tasks,
  onFilterChange,
  onToggleTask,
  onRemoveTask
}: TaskBoardProps): React.JSX.Element {
  return (
    <article className="board-card">
      <div className="board-topline">
        <div className="section-heading">
          <h2>Today&apos;s board</h2>
          <p>Filter the list and close cards as you go.</p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Task filter">
          <button
            className={filter === 'all' ? 'filter-pill active' : 'filter-pill'}
            onClick={() => onFilterChange('all')}
            type="button"
          >
            All
          </button>
          <button
            className={filter === 'open' ? 'filter-pill active' : 'filter-pill'}
            onClick={() => onFilterChange('open')}
            type="button"
          >
            Open
          </button>
          <button
            className={filter === 'done' ? 'filter-pill active' : 'filter-pill'}
            onClick={() => onFilterChange('done')}
            type="button"
          >
            Done
          </button>
        </div>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={onToggleTask} onRemove={onRemoveTask} />
        ))}

        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No cards in this lane</h3>
            <p>Switch filters or add a new focus card to keep the board moving.</p>
          </div>
        ) : null}
      </div>
    </article>
  )
}

export default TaskBoard

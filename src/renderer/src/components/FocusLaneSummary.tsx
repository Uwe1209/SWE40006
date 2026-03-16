import { Priority, Task } from '../types'

type FocusLaneSummaryProps = {
  tasks: Task[]
}

const laneOrder: Priority[] = ['Glow', 'Steady', 'Deep']

const laneDescriptions: Record<Priority, string> = {
  Glow: 'Quick wins and warm-up tasks',
  Steady: 'Balanced work for the middle stretch',
  Deep: 'Longer sessions that need full focus'
}

function FocusLaneSummary({ tasks }: FocusLaneSummaryProps): React.JSX.Element {
  return (
    <section className="lane-summary" aria-label="Focus lane summary">
      {laneOrder.map((lane) => {
        const total = tasks.filter((task) => task.priority === lane).length
        const completed = tasks.filter((task) => task.priority === lane && task.done).length

        return (
          <article key={lane} className={`lane-card lane-${lane.toLowerCase()}`}>
            <div className="lane-card-topline">
              <span className="lane-name">{lane}</span>
              <strong>{total}</strong>
            </div>
            <p>{laneDescriptions[lane]}</p>
            <div className="lane-progress-track" aria-hidden="true">
              <div
                className="lane-progress-fill"
                style={{ width: `${total === 0 ? 0 : Math.round((completed / total) * 100)}%` }}
              />
            </div>
            <span className="lane-meta">
              {completed} complete{total === 1 ? '' : ` of ${total}`}
            </span>
          </article>
        )
      })}
    </section>
  )
}

export default FocusLaneSummary

import { FormEvent, useState } from 'react'
import { Priority } from '../types'

type TaskComposerProps = {
  onAddTask: (task: { title: string; note: string; priority: Priority }) => void
}

function TaskComposer({ onAddTask }: TaskComposerProps): React.JSX.Element {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [priority, setPriority] = useState<Priority>('Glow')

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedNote = note.trim()

    if (!trimmedTitle) return

    onAddTask({
      title: trimmedTitle,
      note: trimmedNote || 'No note yet. Keep the next step light and obvious.',
      priority
    })

    setTitle('')
    setNote('')
    setPriority('Glow')
  }

  return (
    <article className="composer-card">
      <div className="section-heading">
        <h2>New focus card</h2>
        <p>Use the reducer-powered form to add what matters next.</p>
      </div>

      <form className="composer-form" onSubmit={handleSubmit}>
        <label>
          <span>Title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Finish the onboarding mockup"
          />
        </label>

        <label>
          <span>Note</span>
          <textarea
            rows={4}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Leave yourself a tiny bit of context."
          />
        </label>

        <label>
          <span>Energy lane</span>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value as Priority)}
          >
            <option value="Glow">Glow</option>
            <option value="Steady">Steady</option>
            <option value="Deep">Deep</option>
          </select>
        </label>

        <button className="primary-button" type="submit">
          Add card
        </button>
      </form>
    </article>
  )
}

export default TaskComposer

import { format } from 'date-fns'

type HeroPanelProps = {
  focusScore: number
  completedCount: number
  totalCount: number
}

function HeroPanel({ focusScore, completedCount, totalCount }: HeroPanelProps): React.JSX.Element {
  return (
    <section className="hero-panel">
      <div className="hero-copy">
        <p className="eyebrow">Momentum Desk</p>
        <h1>Plan a calm day, then move one tile at a time.</h1>
        <p className="hero-text">
          A compact focus board for capturing tasks, tracking progress, and keeping the next
          meaningful action visible.
        </p>
        <p className="hero-date">Today is {format(new Date(), 'EEEE, MMMM d')}</p>
      </div>

      <div className="score-card">
        <span>Focus score</span>
        <strong>{focusScore}%</strong>
        <p>
          {completedCount} of {totalCount} cards complete
        </p>
      </div>
    </section>
  )
}

export default HeroPanel

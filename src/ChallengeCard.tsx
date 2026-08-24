import type { Challenge } from './challenges'
import { ArrowIcon, CrownIcon } from './icons'

type ChallengeCardProps = {
  challenge: Challenge
  isRolling: boolean
  onRoll: () => void
}

export function ChallengeCard({ challenge, isRolling, onRoll }: ChallengeCardProps) {
  return (
    <div className={`card-stage${isRolling ? ' is-rolling' : ''}`}>
      <div className="impact-lines" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <article className="challenge-frame" aria-live="polite" aria-atomic="true">
        <div className="challenge-card">
          <div className="card-topline">
            <span className="category-flag">
              <span className="squad-dot" aria-hidden="true" />
              {challenge.category}
            </span>
            <span className="challenge-mark" aria-hidden="true">
              <CrownIcon />
            </span>
          </div>

          <div className="card-copy">
            <h2>{challenge.title}</h2>
            <div className="rule-divider" aria-hidden="true"><span>★</span></div>
            <p>{challenge.rule}</p>
          </div>

          <div className="difficulty" aria-label={`Difficulty ${challenge.difficulty} out of 5`}>
            <span>Difficulty:</span>
            <span className="stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className={star <= challenge.difficulty ? 'filled' : ''}>★</i>
              ))}
            </span>
          </div>

          <button className="roll-button" type="button" onClick={onRoll} disabled={isRolling}>
            <span>{isRolling ? 'Dropping...' : 'Drop another'}</span>
            <ArrowIcon />
          </button>
        </div>
      </article>
      <div className="dust-cloud dust-left" aria-hidden="true"><i /><i /><i /></div>
      <div className="dust-cloud dust-right" aria-hidden="true"><i /><i /><i /></div>
    </div>
  )
}

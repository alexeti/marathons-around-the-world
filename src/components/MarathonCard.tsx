import { type SyntheticEvent, useState } from 'react'
import type { Marathon, Reminder } from '../types/marathon'
import { formatDisplayDate, getMonthBadge } from '../utils/date'
import { ReminderForm } from './ReminderForm'

const fallbackImageUrl = '/marathon-fallback.svg'

type MarathonCardProps = {
  marathon: Marathon
  hasSavedReminder: boolean
  onReminderSaved: (reminder: Reminder) => void
}

function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget

  if (!image.src.endsWith(fallbackImageUrl)) {
    image.src = fallbackImageUrl
  }
}

export function MarathonCard({
  marathon,
  hasSavedReminder,
  onReminderSaved,
}: MarathonCardProps) {
  const [isReminderOpen, setIsReminderOpen] = useState(false)

  return (
    <article className="marathon-card">
      <div className="card-image-wrap">
        <img
          src={marathon.imageUrl}
          alt={`${marathon.city} city landmark for ${marathon.name}`}
          className="card-image"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="card-badges">
          <span className="badge badge-month">{getMonthBadge(marathon.date)}</span>
          {hasSavedReminder ? <span className="badge badge-saved">Reminder saved</span> : null}
        </div>
      </div>

      <div className="card-content">
        <div className="card-heading">
          <p className="country">{marathon.country}</p>
          <h2>{marathon.city} / {marathon.name}</h2>
        </div>

        <dl className="details-list">
          <div>
            <dt>Race date</dt>
            <dd>{formatDisplayDate(marathon.date)}</dd>
          </div>
        </dl>

        <p className="visa-badge">{marathon.visaNote}</p>

        <div className="card-actions">
          <a href={marathon.officialUrl} target="_blank" rel="noopener noreferrer">
            Official website
          </a>
          <button type="button" onClick={() => setIsReminderOpen((isOpen) => !isOpen)}>
            {isReminderOpen ? 'Close reminder' : 'Set reminder'}
          </button>
        </div>

        {isReminderOpen ? (
          <ReminderForm marathon={marathon} onReminderSaved={onReminderSaved} />
        ) : null}
      </div>
    </article>
  )
}

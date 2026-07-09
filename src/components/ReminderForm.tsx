import { useState } from 'react'
import type { Marathon, Reminder } from '../types/marathon'
import { formatDisplayDate } from '../utils/date'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ReminderFormProps = {
  marathon: Marathon
  onReminderSaved: (reminder: Reminder) => void
}

export function ReminderForm({ marathon, onReminderSaved }: ReminderFormProps) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSaved, setIsSaved] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedEmail = email.trim()
    if (!emailPattern.test(trimmedEmail)) {
      setError('Enter a valid email address.')
      setIsSaved(false)
      return
    }

    onReminderSaved({
      marathonId: marathon.id,
      marathonName: marathon.name,
      email: trimmedEmail,
      reminderDate: marathon.date,
      createdAt: new Date().toISOString(),
    })

    setError('')
    setIsSaved(true)
    setEmail('')
  }

  return (
    <form className="reminder-form" onSubmit={handleSubmit} noValidate>
      <div className="reminder-summary">
        <strong>{marathon.name}</strong>
        <span>Race date: {formatDisplayDate(marathon.date)}</span>
      </div>

      <label htmlFor={`${marathon.id}-email`}>Email address</label>
      <div className="reminder-controls">
        <input
          id={`${marathon.id}-email`}
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="runner@example.com"
          aria-describedby={error ? `${marathon.id}-email-error` : undefined}
        />
        <button type="submit">Save</button>
      </div>

      {error ? (
        <p className="form-message form-message-error" id={`${marathon.id}-email-error`}>
          {error}
        </p>
      ) : null}

      {isSaved ? (
        <p className="form-message form-message-success">
          Reminder saved. We will keep the race date on your radar.
        </p>
      ) : null}
    </form>
  )
}

import type { Marathon, Reminder } from '../types/marathon'
import { MarathonCard } from './MarathonCard'
import { useState } from 'react'

const remindersStorageKey = 'marathon-reminders'

function readStoredReminders(): Reminder[] {
  try {
    const storedReminders = window.localStorage.getItem(remindersStorageKey)
    return storedReminders ? JSON.parse(storedReminders) : []
  } catch {
    return []
  }
}

function writeStoredReminders(reminders: Reminder[]) {
  window.localStorage.setItem(remindersStorageKey, JSON.stringify(reminders))
}

type MarathonGridProps = {
  marathons: Marathon[]
}

export function MarathonGrid({ marathons }: MarathonGridProps) {
  const [savedReminders, setSavedReminders] = useState<Reminder[]>(readStoredReminders)

  function handleReminderSaved(reminder: Reminder) {
    setSavedReminders((currentReminders) => {
      const nextReminders = [
        ...currentReminders.filter((item) => item.marathonId !== reminder.marathonId),
        reminder,
      ]

      writeStoredReminders(nextReminders)
      return nextReminders
    })
  }

  return (
    <section className="marathon-grid" aria-label="Marathon cards ordered by date">
      {marathons.map((marathon) => (
        <MarathonCard
          key={marathon.id}
          marathon={marathon}
          hasSavedReminder={savedReminders.some((reminder) => reminder.marathonId === marathon.id)}
          onReminderSaved={handleReminderSaved}
        />
      ))}
    </section>
  )
}

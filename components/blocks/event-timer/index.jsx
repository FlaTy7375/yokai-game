"use client"

import { useEffect, useState } from "react"
import { EventTimerContainer, EventTimerText } from "./style"
import { EVENT_CONFIG } from "../../../lib/hooks/use-events"

export function EventTimerComponent({ currentEvent, eventStartTime }) {
  const [timeRemaining, setTimeRemaining] = useState(null)

  useEffect(() => {
    if (!currentEvent || !eventStartTime) {
      setTimeRemaining(null)
      return
    }

    const updateTimer = () => {
      const elapsed = Date.now() - eventStartTime
      const duration = EVENT_CONFIG[currentEvent]?.duration || 30000
      const remaining = Math.max(0, duration - elapsed)
      setTimeRemaining(remaining)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 100)

    return () => clearInterval(interval)
  }, [currentEvent, eventStartTime])

  if (!currentEvent || !eventStartTime || timeRemaining === null || timeRemaining === 0) {
    return null
  }

  const seconds = Math.ceil(timeRemaining / 1000)
  const minutes = Math.floor(seconds / 60)
  const displaySeconds = seconds % 60

  return (
    <EventTimerContainer $eventType={currentEvent}>
      <EventTimerText $eventType={currentEvent}>
        {minutes}:{displaySeconds.toString().padStart(2, "0")}
      </EventTimerText>
    </EventTimerContainer>
  )
}


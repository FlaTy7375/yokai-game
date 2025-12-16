"use client"

import { useEffect, useState } from "react"
import { EventAnnouncementOverlay, EventAnnouncement, EventTitle, EventDescription } from "./style"
import { EVENT_CONFIG } from "../../../lib/hooks/use-events"

export function EventAnnouncementComponent({ currentEvent }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (currentEvent && currentEvent !== null) {
      setIsVisible(true)
      // Скрываем через 3 секунды
      const timer = setTimeout(() => {
        setIsVisible(false)
      }, 3000)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [currentEvent])

  if (!currentEvent || currentEvent === null || !isVisible) {
    return null
  }

  const eventConfig = EVENT_CONFIG[currentEvent]

  return (
    <EventAnnouncementOverlay>
      <EventAnnouncement $eventType={currentEvent} $isVisible={isVisible}>
        <EventTitle $eventType={currentEvent}>{eventConfig.name}</EventTitle>
        <EventDescription>{eventConfig.description}</EventDescription>
      </EventAnnouncement>
    </EventAnnouncementOverlay>
  )
}



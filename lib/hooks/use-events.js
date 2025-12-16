"use client"

import { useState, useEffect } from "react"

export const EVENT_TYPES = {
  BLOOD_MOON: "blood-moon",
  TIME_BREACH: "time-breach",
  REALITY_PORTAL: "reality-portal",
  BALANCE_BREAK: "balance-break",
  NONE: null,
}

export const EVENT_CONFIG = {
  [EVENT_TYPES.BLOOD_MOON]: {
    name: "Кровавая Луна",
    description: "Древняя тьма пробуждается",
    duration: 30000,
    visualEffect: "red",
  },
  [EVENT_TYPES.TIME_BREACH]: {
    name: "Время Перемен",
    description: "Временной разрыв в пространстве",
    duration: 30000,
    visualEffect: "purple",
  },
  [EVENT_TYPES.REALITY_PORTAL]: {
    name: "Портал Реальности",
    description: "Граница миров истончается",
    duration: 30000,
    visualEffect: "blue",
  },
  [EVENT_TYPES.BALANCE_BREAK]: {
    name: "Нарушение Баланса",
    description: "Силы порядка и хаоса сталкиваются",
    duration: 30000,
    visualEffect: "green",
  },
}

export function useEvents(capturedCount, angryCount, districtChanged) {
  const [currentEvent, setCurrentEvent] = useState(EVENT_TYPES.NONE)
  const [eventStartTime, setEventStartTime] = useState(null)

  useEffect(() => {
    if (currentEvent && currentEvent !== EVENT_TYPES.NONE && eventStartTime) {
      const timer = setInterval(() => {
        const elapsed = Date.now() - eventStartTime
        const duration = EVENT_CONFIG[currentEvent].duration
        if (elapsed >= duration) {
          setCurrentEvent(EVENT_TYPES.NONE)
          setEventStartTime(null)
        }
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [currentEvent, eventStartTime])

  useEffect(() => {
    if (currentEvent !== EVENT_TYPES.NONE) {
      return
    }

    const checkInterval = setInterval(() => {
      const allEvents = [
        EVENT_TYPES.BLOOD_MOON,
        EVENT_TYPES.TIME_BREACH,
        EVENT_TYPES.REALITY_PORTAL,
        EVENT_TYPES.BALANCE_BREAK,
      ]

      const selectedEvent = allEvents[Math.floor(Math.random() * allEvents.length)]
      setCurrentEvent(selectedEvent)
      setEventStartTime(Date.now())
    }, 5000)

    return () => clearInterval(checkInterval)
  }, [currentEvent, capturedCount, angryCount, districtChanged])

  return { currentEvent, eventStartTime }
}


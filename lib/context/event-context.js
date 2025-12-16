"use client"

import { createContext, useContext } from "react"

export const EventContext = createContext(null)

export function useEventContext() {
  return useContext(EventContext)
}



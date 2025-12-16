"use client"

import { useState, useEffect } from "react"
import {
  HeaderContainer,
  LogoSection,
  LogoIcon,
  LogoText,
  LogoTitle,
  StatusSection,
  TimeDisplay,
} from "./style"

export function Header() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <HeaderContainer>
      <LogoSection>
        <LogoIcon>
          <img src="/eye-icon.svg" alt="Eye" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </LogoIcon>
        <LogoText>
          <LogoTitle>Система Мониторинга Ёкаев</LogoTitle>
        </LogoText>
      </LogoSection>
      <StatusSection>
        <TimeDisplay>{time || "--:--:--"}</TimeDisplay>
      </StatusSection>
    </HeaderContainer>
  )
}






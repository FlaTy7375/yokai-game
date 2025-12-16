"use client"

import styled from "styled-components"

export const EventTimerContainer = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1500;
  background: rgba(0, 0, 0, 0.8);
  border: 2px solid ${(props) => {
    if (props.$eventType === "blood-moon") return "#dc2626"
    if (props.$eventType === "time-breach") return "#9333ea"
    if (props.$eventType === "reality-portal") return "#3b82f6"
    if (props.$eventType === "balance-break") return "#10b981"
    return "#ffffff"
  }};
  border-radius: 8px;
  padding: 8px 16px;
  box-shadow: 0 0 20px ${(props) => {
    if (props.$eventType === "blood-moon") return "rgba(220, 38, 38, 0.5)"
    if (props.$eventType === "time-breach") return "rgba(147, 51, 234, 0.5)"
    if (props.$eventType === "reality-portal") return "rgba(59, 130, 246, 0.5)"
    if (props.$eventType === "balance-break") return "rgba(16, 185, 129, 0.5)"
    return "rgba(255, 255, 255, 0.5)"
  }};
`

export const EventTimerText = styled.div`
  font-size: 24px;
  font-weight: 700;
  font-family: 'Courier New', monospace;
  color: ${(props) => {
    if (props.$eventType === "blood-moon") return "#fca5a5"
    if (props.$eventType === "time-breach") return "#c084fc"
    if (props.$eventType === "reality-portal") return "#93c5fd"
    if (props.$eventType === "balance-break") return "#6ee7b7"
    return "#ffffff"
  }};
  text-shadow: 0 0 10px ${(props) => {
    if (props.$eventType === "blood-moon") return "rgba(220, 38, 38, 0.8)"
    if (props.$eventType === "time-breach") return "rgba(147, 51, 234, 0.8)"
    if (props.$eventType === "reality-portal") return "rgba(59, 130, 246, 0.8)"
    if (props.$eventType === "balance-break") return "rgba(16, 185, 129, 0.8)"
    return "rgba(255, 255, 255, 0.8)"
  }};
  letter-spacing: 2px;
`


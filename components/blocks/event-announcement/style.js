"use client"

import styled, { keyframes } from "styled-components"

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`

const fadeOut = keyframes`
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.8) translateY(-20px);
  }
`

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
`

export const EventAnnouncementOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  pointer-events: none;
`

export const EventAnnouncement = styled.div`
  background: rgba(0, 0, 0, 0.95);
  border: 3px solid ${(props) => {
    if (props.$eventType === "blood-moon") return "#dc2626"
    if (props.$eventType === "time-breach") return "#9333ea"
    if (props.$eventType === "reality-portal") return "#3b82f6"
    if (props.$eventType === "balance-break") return "#10b981"
    return "#ffffff"
  }};
  border-radius: 16px;
  padding: 40px 60px;
  text-align: center;
  box-shadow: 0 0 40px ${(props) => {
    if (props.$eventType === "blood-moon") return "rgba(220, 38, 38, 0.6)"
    if (props.$eventType === "time-breach") return "rgba(147, 51, 234, 0.6)"
    if (props.$eventType === "reality-portal") return "rgba(59, 130, 246, 0.6)"
    if (props.$eventType === "balance-break") return "rgba(16, 185, 129, 0.6)"
    return "rgba(255, 255, 255, 0.6)"
  }};
  animation: ${(props) => (props.$isVisible ? fadeIn : fadeOut)} 0.5s ease-in-out;
  animation-fill-mode: forwards;
`

export const EventTitle = styled.h1`
  font-size: 48px;
  font-weight: 900;
  margin: 0 0 16px 0;
  color: ${(props) => {
    if (props.$eventType === "blood-moon") return "#fca5a5"
    if (props.$eventType === "time-breach") return "#c084fc"
    if (props.$eventType === "reality-portal") return "#93c5fd"
    if (props.$eventType === "balance-break") return "#6ee7b7"
    return "#ffffff"
  }};
  text-shadow: 0 0 20px ${(props) => {
    if (props.$eventType === "blood-moon") return "rgba(220, 38, 38, 0.8)"
    if (props.$eventType === "time-breach") return "rgba(147, 51, 234, 0.8)"
    if (props.$eventType === "reality-portal") return "rgba(59, 130, 246, 0.8)"
    if (props.$eventType === "balance-break") return "rgba(16, 185, 129, 0.8)"
    return "rgba(255, 255, 255, 0.8)"
  }};
  animation: ${pulse} 2s ease-in-out infinite;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: 2px;
  text-transform: uppercase;
`

export const EventDescription = styled.p`
  font-size: 20px;
  margin: 0;
  color: #e5e5e5;
  font-family: var(--font-inter), 'Inter', 'Roboto', sans-serif;
  letter-spacing: 1px;
`



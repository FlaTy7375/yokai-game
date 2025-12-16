"use client"

import styled, { keyframes } from "styled-components"

const blink = keyframes`
  0%, 50%, 100% { opacity: 1; }
  25%, 75% { opacity: 0.5; }
`

export const PanelContainer = styled.div`
  background: #12121a;
  border: 1px solid #2a2a3e;
  border-radius: 8px;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 768px) {
    height: auto;
    max-height: 55vh;
  }
`

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #2a2a3e;
`

export const StatusDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${(props) => (props.$active ? "#00ff88" : "#ff3366")};
  animation: ${blink} 2s ease-in-out infinite;
`

export const PanelTitle = styled.h2`
  color: #e5e5e5;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: monospace;
`

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  /* Третий элемент всегда на всю ширину */
  & > *:nth-child(3) {
    grid-column: 1 / -1;
  }
`

export const StatItem = styled.div`
  background: rgba(0, 255, 136, 0.05);
  border: 1px solid #2a2a3e;
  border-radius: 6px;
  padding: 10px;
  min-width: 0;
`

export const StatLabel = styled.div`
  color: #888899;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
  font-family: monospace;
`

export const StatValue = styled.div`
  color: ${(props) => props.$color || "#e5e5e5"};
  font-size: 24px;
  font-weight: 700;
  font-family: monospace;
`

export const LogContainer = styled.div`
  margin-top: 20px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: rgba(10, 10, 15, 0.5);
  border: 1px solid #2a2a3e;
  border-radius: 6px;
  padding: 12px;

  @media (max-width: 768px) {
    max-height: 35vh;
  }

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #1a1a2e;
  }

  &::-webkit-scrollbar-thumb {
    background: #2a2a3e;
    border-radius: 3px;
  }
`

export const LogEntry = styled.div`
  font-size: 11px;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  padding: 4px 0;
  letter-spacing: 0 !important;
  line-height: 1.4;
  color: ${(props) => {
    // Если есть уровень угрозы 6, используем золотой цвет
    if (props.$threatLevel === 6) {
      return "#FCD34D"
    }
    switch (props.$type) {
      case "capture":
        return "#00ff88"
      case "angry":
        return "#ff3366"
      case "spawn":
        return "#ffaa00"
      default:
        return "#e5e5e5"
    }
  }};
  border-bottom: 1px solid rgba(42, 42, 62, 0.5);
  display: flex;
  align-items: center;
  gap: 6px;

  &:last-child {
    border-bottom: none;
  }

  * {
    letter-spacing: 0 !important;
  }

  img {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    object-fit: contain;
    display: inline-block;
  }
`

export const LogTime = styled.span`
  color: #888899;
  margin-right: 8px;
  letter-spacing: 0 !important;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`

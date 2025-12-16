"use client"

import styled from "styled-components"

export const LayoutContainer = styled.div`
  min-height: 100vh;
  background: #0a0a0f;
  display: flex;
  flex-direction: column;
  position: relative;
`

export const MainContent = styled.main`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 320px;
  grid-template-rows: auto auto;
  gap: 24px;
  padding: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }

  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`

export const MapSection = styled.section`
  grid-column: 1;
  grid-row: 1;
  height: 608px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: filter 0.5s ease;
  overflow: hidden;

  /* Визуальные эффекты для событий */
  ${(props) => {
    if (props.$eventType === "blood-moon") {
      return `
        filter: hue-rotate(0deg) saturate(1.5) brightness(0.85);
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(139, 0, 0, 0.3);
          pointer-events: none;
          z-index: 1000;
          animation: pulse 2s ease-in-out infinite;
        }
      `
    }
    if (props.$eventType === "time-breach") {
      return `
        filter: hue-rotate(270deg) saturate(1.2) brightness(0.9);
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(147, 51, 234, 0.2);
          pointer-events: none;
          z-index: 1000;
          animation: pulse 2s ease-in-out infinite;
        }
      `
    }
    if (props.$eventType === "reality-portal") {
      return `
        filter: hue-rotate(180deg) saturate(1.3) brightness(0.95);
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(59, 130, 246, 0.25);
          pointer-events: none;
          z-index: 1000;
          animation: pulse 2s ease-in-out infinite;
        }
      `
    }
    if (props.$eventType === "balance-break") {
      return `
        filter: hue-rotate(120deg) saturate(1.2) brightness(0.9);
        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(16, 185, 129, 0.2);
          pointer-events: none;
          z-index: 1000;
          animation: pulse 2s ease-in-out infinite;
        }
      `
    }
    return ""
  }}

  @keyframes pulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.5; }
  }

  @media (max-width: 768px) {
    height: 570px;
  }
`

export const SidebarSection = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 20px;
  grid-column: 2;
  grid-row: 1;
  height: 608px;

  @media (max-width: 1024px) {
    grid-column: 1;
    grid-row: 2;
    height: auto;
  }
`

export const CardsSection = styled.section`
  grid-column: 1 / -1;
  grid-row: 2;

  @media (max-width: 1024px) {
    grid-column: 1;
    grid-row: 3;
  }
`

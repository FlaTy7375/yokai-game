"use client"

import styled, { keyframes } from "styled-components"

const scanLine = keyframes`
  0% { top: 0%; }
  100% { top: 100%; }
`

const pulse = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
`

export const MapContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #0d0d14 0%, #12121a 100%);
  border: 1px solid #2a2a3e;
  border-radius: 8px;
  overflow: hidden;
  cursor: url('/crosshair.svg') 12 12, auto;

  * {
    cursor: url('/crosshair.svg') 12 12, auto;
  }

  a, button, [role="button"] {
    cursor: url('/crosshair.svg') 12 12, pointer;
  }
`

export const MapGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(0, 255, 136, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 136, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: ${pulse} 4s ease-in-out infinite;
`

export const ScanLine = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, rgba(0, 255, 136, 0.5) 50%, transparent 100%);
  animation: ${scanLine} 4s linear infinite;
  pointer-events: none;
`

export const MapOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 15, 0.4) 70%, rgba(10, 10, 15, 0.8) 100%);
  pointer-events: none;
`

export const DistrictLabel = styled.div`
  position: absolute;
  left: ${(props) => props.$x}%;
  top: ${(props) => props.$y}%;
  color: #888899;
  font-size: 11px;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: 0;
  opacity: 0.6;
  pointer-events: none;
`

export const CenterMarker = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 12px;
  height: 12px;
  border: 2px solid #00ff88;
  border-radius: 50%;
  background: transparent;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 4px;
    height: 4px;
    background: #00ff88;
    border-radius: 50%;
  }
`

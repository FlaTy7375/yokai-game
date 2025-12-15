"use client"

import styled, { keyframes, css } from "styled-components"

const float = keyframes`
  0%, 100% { transform: translate(-50%, -50%) translateY(0px) rotate(0deg); }
  25% { transform: translate(-50%, -50%) translateY(-8px) rotate(3deg); }
  50% { transform: translate(-50%, -50%) translateY(-4px) rotate(-2deg); }
  75% { transform: translate(-50%, -50%) translateY(-12px) rotate(2deg); }
`

const angryShake = keyframes`
  0%, 100% { transform: translate(-50%, -50%) translateX(0) scale(1.2); }
  25% { transform: translate(-50%, -50%) translateX(-8px) scale(1.3); }
  50% { transform: translate(-50%, -50%) translateX(8px) scale(1.2); }
  75% { transform: translate(-50%, -50%) translateX(-4px) scale(1.25); }
`

const dissolve = keyframes`
  0% { opacity: 1; transform: scale(1); filter: blur(0); }
  50% { opacity: 0.5; transform: scale(1.5); filter: blur(4px); }
  100% { opacity: 0; transform: scale(2); filter: blur(10px); }
`

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 10px rgba(0, 255, 136, 0.5); }
  50% { box-shadow: 0 0 25px rgba(0, 255, 136, 0.8); }
`

const angryGlow = keyframes`
  0%, 100% { box-shadow: 0 0 15px rgba(255, 51, 102, 0.7); }
  50% { box-shadow: 0 0 35px rgba(255, 51, 102, 1); }
`

export const EntityWrapper = styled.div`
  position: absolute;
  left: ${(props) => props.$x}%;
  top: ${(props) => props.$y}%;
  cursor: url('/crosshair.svg') 12 12, pointer;
  transition: left ${(props) => 2 / props.$speed}s ease-out,
    top ${(props) => 2 / props.$speed}s ease-out;
  z-index: 10;

  ${(props) =>
    props.$state === "idle" &&
    css`
      animation: ${float} ${3 / props.$speed}s ease-in-out infinite;
    `}

  ${(props) =>
    props.$state === "angry" &&
    css`
      animation: ${angryShake} ${0.3 / props.$speed}s ease-in-out infinite;
    `}

  ${(props) =>
    props.$state === "dissolving" &&
    css`
      animation: ${dissolve} 1s forwards;
      pointer-events: none;
    `}

  ${(props) =>
    props.$state === "dead" &&
    css`
      display: none;
    `}
`

export const EntityCircle = styled.div`
  width: ${(props) => 50 + props.$threatLevel * 10}px;
  height: ${(props) => 50 + props.$threatLevel * 10}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) =>
    props.$state === "angry"
      ? "radial-gradient(circle, rgba(255,51,102,0.3) 0%, rgba(255,51,102,0.1) 70%)"
      : "radial-gradient(circle, rgba(0,255,136,0.2) 0%, rgba(0,255,136,0.05) 70%)"};
  border: 2px solid ${(props) => (props.$state === "angry" ? "#ff3366" : "#00ff88")};
  animation: ${(props) => (props.$state === "angry" ? angryGlow : glow)} 2s ease-in-out infinite;
  backdrop-filter: blur(4px);
  position: relative;
  overflow: hidden;
  pointer-events: none;

  img {
    width: 80%;
    height: 80%;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
  }

  &:hover {
    transform: scale(1.1);
    border-color: ${(props) => (props.$state === "angry" ? "#ff6699" : "#66ffaa")};
  }
`

export const EntityLabel = styled.div`
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10, 10, 15, 0.9);
  border: 1px solid #2a2a3e;
  border-radius: 4px;
  padding: 2px 8px;
  font-size: 10px;
  color: #e5e5e5;
  white-space: nowrap;
  font-family: var(--font-inter), 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: 0;
  pointer-events: none;
`

export const ThreatIndicator = styled.div`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${(props) => {
    if (props.$level >= 4) return "#ff3366"
    if (props.$level >= 3) return "#ffaa00"
    return "#00ff88"
  }};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
  color: #0a0a0f;
`

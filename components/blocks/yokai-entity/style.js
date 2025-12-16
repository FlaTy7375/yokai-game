"use client"

import styled, { keyframes, css } from "styled-components"

const float = keyframes`
  0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
  25% { transform: translate(-50%, -50%) translateY(-6px); }
  50% { transform: translate(-50%, -50%) translateY(-3px); }
  75% { transform: translate(-50%, -50%) translateY(-9px); }
`

const tenseFloat = keyframes`
  0%, 100% { transform: translate(-50%, -50%) translate(0px, -2px); }
  25% { transform: translate(-50%, -50%) translate(2px, -6px); }
  50% { transform: translate(-50%, -50%) translate(-2px, -4px); }
  75% { transform: translate(-50%, -50%) translate(1px, -8px); }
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

/* glow / angryGlow не используются сейчас, оставляем только движение */

export const EntityWrapper = styled.div.attrs((props) => {
  const style = {
    left: `${props.$x}%`,
    top: `${props.$y}%`,
    transitionDuration: `${2 / props.$speed}s, ${2 / props.$speed}s`,
  }

  if (props.$state === "idle") {
    const base = props.$threatLevel >= 3 ? 2.4 : 3.2
    style.animationDuration = `${base / props.$speed}s`
  } else if (props.$state === "angry") {
    style.animationDuration = `${0.3 / props.$speed}s`
  }

  return { style }
})`
  position: absolute;
  cursor: url('/crosshair.svg') 12 12, pointer;
  z-index: 10;
  transition-property: left, top;
  transition-timing-function: ease-out;

  ${(props) =>
    props.$state === "idle" &&
    (props.$threatLevel >= 3
      ? css`
          /* Напряжённое дрожащее парение для опасных, но ещё не злых */
          animation-name: ${tenseFloat};
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        `
      : css`
          /* Спокойное мягкое парение для безопасных */
          animation-name: ${float};
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        `)}

  ${(props) =>
    props.$state === "angry" &&
    css`
      animation-name: ${angryShake};
      animation-timing-function: ease-in-out;
      animation-iteration-count: infinite;
    `}

  /* Лёгкая реакция на hover — без ломания прицела и трансформаций анимации */
  &:hover ${'' /* внутри просто делаем ёкая чуть ярче */} {
    filter: brightness(1.06);
  }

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
  /* Контейнер без круга – просто область для спрайта */
  width: ${(props) => (56 + props.$threatLevel * 6) * 1.3}px;
  height: ${(props) => (56 + props.$threatLevel * 6) * 1.3}px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  pointer-events: none;
  background: transparent;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    /* Без дополнительной тени под ними */
    filter: none;
  }

  @media (max-width: 768px) {
    width: ${(props) => (56 + props.$threatLevel * 6) * 1.0}px;
    height: ${(props) => (56 + props.$threatLevel * 6) * 1.0}px;
  }
`

export const EntityLabel = styled.div`
  position: absolute;
  bottom: -14px;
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

export const ThreatLevelText = styled.span`
  font-weight: 600;
  color: ${(props) => {
    if (props.$level === 6) return "#FCD34D";
    if (props.$level >= 4) return "#ff3366";
    if (props.$level >= 3) return "#ffaa00";
    if (props.$level === 2) return "#64c8ff";
    return "#00ff88";
  }};
`
